import Image from "next/image";
import Clock from "@/components/Clock";
import { EVENT } from "@/content/event";
import { HERO_PHOTO } from "@/content/gallery";

const DETAILS = [
  { label: "Venue", value: `${EVENT.venue}, ${EVENT.city}` },
  { label: "Format", value: `${EVENT.format.replace(", ", " · ")}` },
  { label: "Summit", value: EVENT.summitShort },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="band relative flex min-h-[min(100svh,980px)] items-stretch overflow-hidden bg-deep pt-[clamp(120px,14vw,160px)] pb-[clamp(56px,7vw,96px)] text-white"
    >
      <Image
        src={HERO_PHOTO.src}
        alt={HERO_PHOTO.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: HERO_PHOTO.position }}
      />
      {/* deep-green wash so the text stays readable */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,44,30,.86)_0%,rgba(20,44,30,.72)_50%,rgba(20,44,30,.55)_100%)]" />

      <div className="wrap relative grid w-full grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-[clamp(32px,5vw,80px)] max-[900px]:grid-cols-1">
        <div className="self-center">
          <p className="mb-4 text-[15px] font-semibold text-lime">
            iGaming AFRIKA Summit {EVENT.dateLong.slice(-4)} · Final day
          </p>
          <h1 className="text-[clamp(52px,7vw,104px)] max-w-2xl text-white">
            <i className="nt">iGA</i> Charity Soccer<span className="block">Tournament 2027</span>
          </h1>
          <p className="mt-6 max-w-[30em] text-[19px] text-white/85 max-[480px]:text-[17px]">
            A day of seven-a-side football in {EVENT.city} that brings former national-team players, coaches and iGA
            Summit delegates onto one pitch to raise funds for water, education and health projects.
          </p>
          <div className="ctas mt-8">
            <a className="btn group lime text-[18px] max-[480px]:text-[17px]" href="#partners">
              Become a partner
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn sec-light text-[18px] max-[480px]:text-[17px]" href="#teams">
              Meet the teams
            </a>
          </div>
        </div>

        {/* matchday card with the countdown: pinned to the bottom of the hero, right column */}
        <aside
          id="matchday"
          aria-label="Match day details"
          className="self-end rounded-[22px] border border-white/15 bg-white/10 p-[clamp(22px,2.6vw,32px)] shadow-[0_20px_50px_rgba(0,0,0,.25)] backdrop-blur-md"
        >
          <p className="font-display text-[clamp(40px,4.4vw,56px)] leading-none font-extrabold uppercase">
            {EVENT.dateShort.replace(" 2027", "")}
          </p>
          <p className="mt-2 text-[16px] text-white/80">
            2027 · Kick-off {EVENT.kickoff} <em className="tag">Proposed</em>
          </p>

          <div className="mt-6">
            <Clock targetISO={EVENT.kickoffISO} />
          </div>

          <dl className="m-0 mt-6 grid gap-3 border-t border-white/20 pt-5 text-[15px]">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex justify-between gap-4">
                <dt className="text-white/70">{d.label}</dt>
                <dd className="m-0 text-right font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[13px] text-white/65">
            Venue, kick-off and format are proposed and subject to confirmation.
          </p>
        </aside>
      </div>
    </section>
  );
}
