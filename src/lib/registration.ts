/* Tournament registration API (backend.igasummit.com).
   URLs are hard-coded on purpose: the site has no .env / env-var dependencies. */

export const API_BASE = "https://backend.igasummit.com/api/tournament";
export const OPTIONS_URL = `${API_BASE}/options/`;
export const REGISTER_URL = `${API_BASE}/register/`;

export type RegistrationOptions = {
  playerTypes: string[];
  positions: string[];
  partnershipInterests: string[];
};

/** Shown until the backend answers, and if it cannot be reached. */
export const FALLBACK_OPTIONS: RegistrationOptions = {
  playerTypes: [
    "Former national-team or professional player",
    "Coach or referee",
    "Summit delegate",
    "Sponsor or partner representative",
  ],
  positions: ["Any", "Goalkeeper", "Defender", "Midfielder", "Forward"],
  partnershipInterests: [
    "Headline sponsor",
    "Charity partner",
    "Strategic partner",
    "Individual or corporate donor",
    "Not sure yet",
  ],
};

export type PlayerPayload = {
  kind: "player";
  fullName: string;
  email: string;
  phone: string;
  organisation?: string;
  playerType: string;
  position?: string;
  message?: string;
  consent: true;
};

export type PartnerPayload = {
  kind: "partner";
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  partnershipInterest: string;
  message?: string;
  consent: true;
};

export type RegistrationPayload = PlayerPayload | PartnerPayload;

/* ---- CSRF token -------------------------------------------------------------
   Fetched from the backend's security endpoint, which returns { csrf_token }.
   Requests send cookies (credentials: "include") so the token validates. */

export const CSRF_URL = "https://backend.igasummit.com/api/security/csrf-token/";

let csrfToken: string | null = null;

export async function fetchCSRFToken(): Promise<string> {
  const res = await fetch(CSRF_URL, { credentials: "include", headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("Failed to fetch CSRF token");
  const data = (await res.json()) as { csrf_token?: unknown };
  if (typeof data.csrf_token !== "string" || !data.csrf_token) throw new Error("No CSRF token in response");
  csrfToken = data.csrf_token;
  return csrfToken;
}

function asList(v: unknown, fallback: string[]): string[] {
  return Array.isArray(v) && v.length && v.every((x) => typeof x === "string") ? v : fallback;
}

export async function fetchOptions(signal?: AbortSignal): Promise<RegistrationOptions> {
  const res = await fetch(OPTIONS_URL, {
    credentials: "include",
    headers: { Accept: "application/json" },
    signal,
  });
  if (!res.ok) throw new Error(`Options request failed (${res.status})`);
  const body: unknown = await res.json();
  const b = (body ?? {}) as Record<string, unknown>;
  return {
    playerTypes: asList(b.playerTypes, FALLBACK_OPTIONS.playerTypes),
    positions: asList(b.positions, FALLBACK_OPTIONS.positions),
    partnershipInterests: asList(b.partnershipInterests, FALLBACK_OPTIONS.partnershipInterests),
  };
}

async function ensureToken(): Promise<string | null> {
  if (csrfToken) return csrfToken;
  try {
    return await fetchCSRFToken();
  } catch {
    return null; // submit anyway and let the server answer
  }
}

export class RegistrationError extends Error {
  constructor(
    message: string,
    /** Field name (payload key) to message, when the server says which field failed. */
    public fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

/** Reads common error shapes: {detail}, {message}, {error}, {errors: {field: msg|[msg]}}, {field: [msg]}. */
function readErrors(body: unknown): { message?: string; fields: Record<string, string> } {
  const fields: Record<string, string> = {};
  if (!body || typeof body !== "object") return { fields };
  const b = body as Record<string, unknown>;
  const text = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").join(" ") : typeof v === "string" ? v : "");
  const message = text(b.detail) || text(b.message) || text(b.error) || text(b.non_field_errors) || undefined;
  const src = b.errors && typeof b.errors === "object" ? (b.errors as Record<string, unknown>) : b;
  for (const [k, v] of Object.entries(src)) {
    if (["detail", "message", "error", "non_field_errors", "errors"].includes(k)) continue;
    const t = text(v);
    if (t) fields[k] = t;
  }
  return { message, fields };
}

export async function submitRegistration(payload: RegistrationPayload): Promise<void> {
  const send = async (token: string | null) =>
    fetch(REGISTER_URL, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { "X-CSRF-Token": token } : {}),
      },
      body: JSON.stringify(payload),
    });

  let res: Response;
  try {
    res = await send(await ensureToken());
    // A stale token gets one retry with a fresh one.
    if (res.status === 403) {
      csrfToken = null;
      res = await send(await ensureToken());
    }
  } catch {
    throw new RegistrationError("We couldn't reach the registration server. Check your connection and try again.");
  }

  if (res.ok) return;

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    /* non-JSON error page */
  }
  const { message, fields } = readErrors(body);
  if (Object.keys(fields).length) {
    throw new RegistrationError(message ?? "Please check the highlighted fields.", fields);
  }
  throw new RegistrationError(
    message ??
      (res.status >= 500
        ? "Something went wrong on our side. Please try again in a few minutes."
        : "We couldn't send your registration. Please check your details and try again."),
  );
}
