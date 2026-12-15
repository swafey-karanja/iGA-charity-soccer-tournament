/* Client-side checks for the registration form. Keys are the payload field names,
   so these messages show in the same place as errors returned by the backend. */

import type { RegistrationOptions } from "@/lib/registration";

export type Kind = "player" | "partner";
export type FieldErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits with an optional leading +, after removing spaces, dashes, dots and brackets. */
const PHONE = /^\+?\d{7,15}$/;
const LETTER = /\p{L}/u;

const get = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

function name(v: string, empty: string, what: string): string | undefined {
  if (!v) return empty;
  if (v.length < 2 || !LETTER.test(v)) return `Enter a valid ${what}.`;
  if (v.length > 100) return `Keep the ${what} under 100 characters.`;
}

function email(v: string): string | undefined {
  if (!v) return "Enter your email address.";
  if (!EMAIL.test(v)) return "Enter a valid email address, like name@example.com.";
}

function phone(v: string): string | undefined {
  if (!v) return "Enter your phone number.";
  if (!PHONE.test(v.replace(/[\s\-().]/g, ""))) {
    return "Enter a valid phone number, like +254712345678.";
  }
}

function choice(v: string, list: string[], empty: string): string | undefined {
  if (!v) return empty;
  if (!list.includes(v)) return "Choose one of the options in the list.";
}

/** Every rule for the form; returns only the fields that fail, in form order. */
export function validateRegistration(kind: Kind, data: FormData, options: RegistrationOptions): FieldErrors {
  const checks: [string, string | undefined][] =
    kind === "player"
      ? [
          ["fullName", name(get(data, "fullName"), "Enter your full name.", "full name")],
          ["email", email(get(data, "email"))],
          ["phone", phone(get(data, "phone"))],
          [
            "organisation",
            get(data, "organisation").length > 150 ? "Keep this under 150 characters." : undefined,
          ],
          ["playerType", choice(get(data, "playerType"), options.playerTypes, "Choose what best describes you.")],
          [
            "position",
            get(data, "position") ? choice(get(data, "position"), options.positions, "") : undefined,
          ],
        ]
      : [
          ["companyName", name(get(data, "companyName"), "Enter your company name.", "company name")],
          ["contactPerson", name(get(data, "contactPerson"), "Enter the contact person's name.", "name")],
          ["email", email(get(data, "email"))],
          ["phone", phone(get(data, "phone"))],
          [
            "partnershipInterest",
            choice(get(data, "partnershipInterest"), options.partnershipInterests, "Choose a partnership interest."),
          ],
        ];
  checks.push(
    ["message", get(data, "message").length > 1000 ? "Keep your message under 1,000 characters." : undefined],
    ["consent", data.get("consent") ? undefined : "Tick this box so we can contact you about your registration."],
  );
  return Object.fromEntries(checks.filter((c): c is [string, string] => Boolean(c[1])));
}
