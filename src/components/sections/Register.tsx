"use client";

import { useEffect, useState, type FocusEvent, type FormEvent } from "react";
import { EVENT } from "@/content/event";
import {
  FALLBACK_OPTIONS,
  RegistrationError,
  fetchOptions,
  submitRegistration,
  type RegistrationOptions,
  type RegistrationPayload,
} from "@/lib/registration";
import { validateRegistration, type Kind } from "@/lib/validation";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/25 aria-[invalid=true]:border-red-600 disabled:opacity-60";
const label = "grid gap-1.5 text-[15px] font-semibold text-deep";

/** Optional text field: trimmed, and left out of the payload when empty. */
function opt(data: FormData, key: string): string | undefined {
  const v = String(data.get(key) ?? "").trim();
  return v === "" ? undefined : v;
}
const req = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

function toPayload(kind: Kind, data: FormData): RegistrationPayload {
  return kind === "player"
    ? {
        kind,
        fullName: req(data, "fullName"),
        email: req(data, "email"),
        phone: req(data, "phone"),
        organisation: opt(data, "organisation"),
        playerType: req(data, "playerType"),
        position: opt(data, "position"),
        message: opt(data, "message"),
        consent: true,
      }
    : {
        kind,
        companyName: req(data, "companyName"),
        contactPerson: req(data, "contactPerson"),
        email: req(data, "email"),
        phone: req(data, "phone"),
        partnershipInterest: req(data, "partnershipInterest"),
        message: opt(data, "message"),
        consent: true,
      };
}

/** Registration for players and partner companies, posted to the iGA Summit backend. */
export default function Register() {
  const [kind, setKind] = useState<Kind>("player");
  const [options, setOptions] = useState<RegistrationOptions>(FALLBACK_OPTIONS);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const ctrl = new AbortController();
    fetchOptions(ctrl.signal)
      .then(setOptions)
      .catch(() => {
        /* keep the built-in options; submitting still works */
      });
    return () => ctrl.abort();
  }, []);

  function reset(next: Kind = kind) {
    setKind(next);
    setStatus("idle");
    setError("");
    setFieldErrors({});
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;

    const invalid = validateRegistration(kind, new FormData(form), options);
    const names = Object.keys(invalid);
    if (names.length) {
      setFieldErrors(invalid);
      setStatus("error");
      setError(
        names.length === 1
          ? "Please fix the highlighted field."
          : `Please fix the ${names.length} highlighted fields.`,
      );
      (form.elements.namedItem(names[0]) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    setError("");
    setFieldErrors({});
    try {
      await submitRegistration(toPayload(kind, new FormData(form)));
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      if (err instanceof RegistrationError) {
        setError(err.message);
        setFieldErrors(err.fields);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

  /** Re-checks one field when the user leaves it, or as they fix a field already marked wrong. */
  function recheck(el: EventTarget | null, onlyIfMarked: boolean) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) return;
    const field = el.name;
    if (!field || !el.form || (onlyIfMarked && !fieldErrors[field])) return;
    // Don't flag an empty field just because the user tabbed past it; submit catches that.
    if (!onlyIfMarked && el.type !== "checkbox" && el.value.trim() === "") return;
    const msg = validateRegistration(kind, new FormData(el.form), options)[field];
    if (msg === fieldErrors[field]) return;
    const next = { ...fieldErrors };
    if (msg) next[field] = msg;
    else delete next[field];
    setFieldErrors(next);
    if (Object.keys(next).length === 0 && status === "error") {
      setStatus("idle");
      setError("");
    }
  }

  const sending = status === "sending";
  const fieldProps = (name: string) => ({
    name,
    disabled: sending,
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `${name}-err` : undefined,
  });
  const fieldError = (name: string) =>
    fieldErrors[name] ? (
      <span id={`${name}-err`} className="text-[14px] font-medium text-red-700">
        {fieldErrors[name]}
      </span>
    ) : null;

  const tab = (k: Kind, text: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={kind === k}
      aria-controls="register-form"
      disabled={sending}
      onClick={() => reset(k)}
      className={`rounded-full px-5 py-2.5 text-[16px] leading-tight font-bold transition-colors max-[480px]:rounded-[14px] max-[480px]:px-3 max-[480px]:text-[15px] ${
        kind === k ? "bg-deep text-white" : "text-deep hover:bg-white"
      }`}
    >
      {text}
    </button>
  );

  return (
    <section className="band bg-mist" id="register" aria-labelledby="register-h">
      <div className="wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-start gap-[clamp(28px,5vw,72px)] max-[900px]:grid-cols-1">
        <div>
          <p className="eyebrow">Register</p>
          <h2 id="register-h" className="mb-5">
            Play or partner with us.
          </h2>
          <p className="text-muted">
            Former professionals, coaches and summit delegates can register to play. Companies can register to
            sponsor, fund a project or provide in-kind support.
          </p>
          <p className="mt-3.5 text-muted">
            Places and team allocation are confirmed by the organising team.
          </p>
        </div>

        <div className="rounded-[22px] border border-line bg-white p-[clamp(20px,3vw,36px)]">
          <div role="tablist" aria-label="Registration type" className="mb-6 inline-flex gap-1 rounded-full bg-mist p-1 max-[480px]:grid max-[480px]:w-full max-[480px]:grid-cols-2 max-[480px]:rounded-[18px]">
            {tab("player", "I want to play")}
            {tab("partner", "My company wants to partner")}
          </div>

          {status === "sent" ? (
            <div role="status" className="grid gap-4 rounded-[14px] border-l-4 border-lime bg-mist px-5 py-6">
              <p className="m-0 text-[20px] font-extrabold text-deep">
                {kind === "player" ? "You're registered to play." : "Thanks, we've received your partnership interest."}
              </p>
              <p className="m-0 text-muted">
                The organising team will confirm by email. If you don&apos;t hear from us, write to{" "}
                <a className="font-semibold text-green underline" href={`mailto:${EVENT.email}`}>
                  {EVENT.email}
                </a>
                .
              </p>
              <div>
                <button type="button" onClick={() => reset()} className="btn sec cursor-pointer">
                  Send another registration
                </button>
              </div>
            </div>
          ) : (
            <form
              id="register-form"
              key={kind}
              onSubmit={onSubmit}
              onBlur={(e: FocusEvent<HTMLFormElement>) => recheck(e.target, false)}
              onChange={(e) => recheck(e.target, true)}
              noValidate
              aria-busy={sending}
              className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1"
            >
              {kind === "player" ? (
                <>
                  <label className={label}>
                    Full name
                    <input className={input} {...fieldProps("fullName")} required autoComplete="name" />
                    {fieldError("fullName")}
                  </label>
                  <label className={label}>
                    Email
                    <input className={input} {...fieldProps("email")} type="email" required autoComplete="email" />
                    {fieldError("email")}
                  </label>
                  <label className={label}>
                    Phone
                    <input className={input} {...fieldProps("phone")} type="tel" required autoComplete="tel" />
                    {fieldError("phone")}
                  </label>
                  <label className={label}>
                    <span>
                      Company or organisation <span className="font-normal text-muted">(optional)</span>
                    </span>
                    <input className={input} {...fieldProps("organisation")} autoComplete="organization" />
                    {fieldError("organisation")}
                  </label>
                  <label className={label}>
                    I am a
                    <select className={input} {...fieldProps("playerType")} required defaultValue="">
                      <option value="" disabled>
                        Choose one
                      </option>
                      {options.playerTypes.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    {fieldError("playerType")}
                  </label>
                  <label className={label}>
                    Preferred position
                    <select className={input} {...fieldProps("position")} defaultValue={options.positions[0]}>
                      {options.positions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    {fieldError("position")}
                  </label>
                </>
              ) : (
                <>
                  <label className={label}>
                    Company name
                    <input className={input} {...fieldProps("companyName")} required autoComplete="organization" />
                    {fieldError("companyName")}
                  </label>
                  <label className={label}>
                    Contact person
                    <input className={input} {...fieldProps("contactPerson")} required autoComplete="name" />
                    {fieldError("contactPerson")}
                  </label>
                  <label className={label}>
                    Work email
                    <input className={input} {...fieldProps("email")} type="email" required autoComplete="email" />
                    {fieldError("email")}
                  </label>
                  <label className={label}>
                    Phone
                    <input className={input} {...fieldProps("phone")} type="tel" required autoComplete="tel" />
                    {fieldError("phone")}
                  </label>
                  <label className={`${label} col-span-full`}>
                    Partnership interest
                    <select className={input} {...fieldProps("partnershipInterest")} required defaultValue="">
                      <option value="" disabled>
                        Choose one
                      </option>
                      {options.partnershipInterests.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    {fieldError("partnershipInterest")}
                  </label>
                </>
              )}
              <label className={`${label} col-span-full`}>
                <span>
                  Anything else <span className="font-normal text-muted">(optional)</span>
                </span>
                <textarea className={`${input} min-h-28 resize-y`} {...fieldProps("message")} />
                {fieldError("message")}
              </label>
              <div className="col-span-full grid gap-1.5">
                <label className="flex items-start gap-3 text-[15px] text-muted">
                  <input
                    type="checkbox"
                    {...fieldProps("consent")}
                    required
                    className="mt-0.5 size-5 flex-none accent-green"
                  />
                  I agree to be contacted by email about the {EVENT.shortName}.
                </label>
                {fieldError("consent")}
              </div>
              <div className="col-span-full flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className="btn pri cursor-pointer disabled:cursor-wait disabled:opacity-70 max-[480px]:w-full max-[480px]:justify-center"
                >
                  {sending && (
                    <span
                      aria-hidden
                      className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    />
                  )}
                  {sending ? "Sending…" : kind === "player" ? "Register to play" : "Register as a partner"}
                </button>
                {status === "error" && (
                  <p role="alert" className="m-0 text-[15px] font-semibold text-red-700">
                    {error}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
