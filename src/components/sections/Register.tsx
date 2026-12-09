"use client";

import { useState, type FormEvent } from "react";
import { EVENT } from "@/content/event";
import { PARTNERS } from "@/content/partners";

type Kind = "player" | "partner";

const input =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/25";
const label = "grid gap-1.5 text-[15px] font-semibold text-deep";

/**
 * Registration for players and partner companies.
 * There is no backend yet: submitting opens a pre-filled email to the partnerships team.
 * TODO(owner): when a form service or API is chosen, post the same fields there instead.
 */
export default function Register() {
  const [kind, setKind] = useState<Kind>("player");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [...data.entries()]
      .filter(([, v]) => String(v).trim() !== "")
      .map(([k, v]) => `${k}: ${String(v).trim()}`);
    const subject =
      kind === "player"
        ? `Player registration: ${EVENT.name}`
        : `Partner registration (${data.get("Company")}): ${EVENT.name}`;
    window.location.href = `mailto:${EVENT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  const tab = (k: Kind, text: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={kind === k}
      aria-controls="register-form"
      onClick={() => {
        setKind(k);
        setSent(false);
      }}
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
            Places and team allocation are confirmed by the organising team. We will reply by email.
          </p>
          {/*<p className="mt-6 rounded-[14px] border-l-4 border-lime bg-white px-5 py-4 text-[15px] text-muted">*/}
          {/*  <strong className="text-deep">Your details:</strong> we use them only to contact you about the*/}
          {/*  tournament. Nothing is stored on this website: sending the form opens an email to the {EVENT.partnershipsTeam}{" "}*/}
          {/*  ({EVENT.email}) for you to send.*/}
          {/*</p>*/}
        </div>

        <div className="rounded-[22px] border border-line bg-white p-[clamp(20px,3vw,36px)]">
          <div role="tablist" aria-label="Registration type" className="mb-6 inline-flex gap-1 rounded-full bg-mist p-1 max-[480px]:grid max-[480px]:w-full max-[480px]:grid-cols-2 max-[480px]:rounded-[18px]">
            {tab("player", "I want to play")}
            {tab("partner", "My company wants to partner")}
          </div>

          <form id="register-form" key={kind} onSubmit={onSubmit} className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
            {kind === "player" ? (
              <>
                <label className={label}>
                  Full name
                  <input className={input} name="Name" required autoComplete="name" />
                </label>
                <label className={label}>
                  Email
                  <input className={input} name="Email" type="email" required autoComplete="email" />
                </label>
                <label className={label}>
                  Phone
                  <input className={input} name="Phone" type="tel" required autoComplete="tel" />
                </label>
                <label className={label}>
                  <span>
                    Company or organisation <span className="font-normal text-muted">(optional)</span>
                  </span>
                  <input className={input} name="Organisation" autoComplete="organization" />
                </label>
                <label className={label}>
                  I am a
                  <select className={input} name="Player type" required defaultValue="">
                    <option value="" disabled>
                      Choose one
                    </option>
                    <option>Former national-team or professional player</option>
                    <option>Coach or referee</option>
                    <option>Summit delegate</option>
                    <option>Sponsor or partner representative</option>
                  </select>
                </label>
                <label className={label}>
                  Preferred position
                  <select className={input} name="Position" defaultValue="Any">
                    <option>Any</option>
                    <option>Goalkeeper</option>
                    <option>Defender</option>
                    <option>Midfielder</option>
                    <option>Forward</option>
                  </select>
                </label>
              </>
            ) : (
              <>
                <label className={label}>
                  Company name
                  <input className={input} name="Company" required autoComplete="organization" />
                </label>
                <label className={label}>
                  Contact person
                  <input className={input} name="Contact" required autoComplete="name" />
                </label>
                <label className={label}>
                  Work email
                  <input className={input} name="Email" type="email" required autoComplete="email" />
                </label>
                <label className={label}>
                  Phone
                  <input className={input} name="Phone" type="tel" required autoComplete="tel" />
                </label>
                <label className={`${label} col-span-full`}>
                  Partnership interest
                  <select className={input} name="Interest" required defaultValue="">
                    <option value="" disabled>
                      Choose one
                    </option>
                    {PARTNERS.map((p) => (
                      <option key={p.title}>{p.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </label>
              </>
            )}
            <label className={`${label} col-span-full`}>
              <span>
                    Anything else <span className="font-normal text-muted">(optional)</span>
                  </span>
              <textarea className={`${input} min-h-28 resize-y`} name="Message" />
            </label>
            <label className="col-span-full flex items-start gap-3 text-[15px] text-muted">
              <input type="checkbox" required className="mt-0.5 size-5 flex-none accent-green" />
              I agree to be contacted by email about the {EVENT.shortName}.
            </label>
            <div className="col-span-full flex flex-wrap items-center gap-4">
              <button type="submit" className="btn pri cursor-pointer max-[480px]:w-full max-[480px]:justify-center">
                {kind === "player" ? "Register to play" : "Register as a partner"}
              </button>
              {sent && (
                <p role="status" className="m-0 text-[15px] font-semibold text-green">
                  Your email app should open with your details. Press send to finish.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
