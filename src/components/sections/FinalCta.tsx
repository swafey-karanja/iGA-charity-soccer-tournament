import { EVENT, partnerMailto } from "@/content/event";

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const cta = "btn group min-h-[54px] px-6 font-wide text-[15px] font-bold max-[480px]:min-h-12 max-[480px]:w-full max-[480px]:justify-center max-[480px]:text-[14px]";

export default function FinalCta() {
  return (
    <section className="band" id="contact" aria-labelledby="final-h">
      <div className="wrap relative overflow-hidden rounded-[28px] bg-[#213d2c] px-[clamp(24px,5vw,56px)] py-[clamp(36px,5vw,64px)] text-white">
        {/* soft lime glow in the bottom-right corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -bottom-44 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(190,214,48,.32)_0%,rgba(190,214,48,.12)_40%,rgba(190,214,48,0)_70%)]"
        />
        <div className="relative grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center gap-[clamp(28px,5vw,72px)] max-[820px]:grid-cols-1">
          <div>
            <h2
              id="final-h"
              className="font-wide text-[clamp(36px,4.6vw,62px)] leading-[1.02] font-extrabold tracking-[-0.02em] text-white normal-case [font-stretch:125%]"
            >
              See you on the pitch,{" "}
              <span className="whitespace-nowrap text-[1.1em] font-semibold tracking-normal text-lime italic [font-stretch:100%]">
                {EVENT.dayMonth}.
              </span>
            </h2>
            <p className="mt-5 max-w-[32em] text-[17px] leading-[1.65] text-[#dfe9e2]">
              Sponsorship, in-kind support or a gift of any size: the {EVENT.partnershipsTeam} will take you through
              it.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3.5 max-[480px]:items-stretch">
            <a
              href={`mailto:${EVENT.email}`}
              className="mb-1 self-start border-b-2 border-lime pb-1 font-wide text-[18px] max-[480px]:text-[16px] font-bold text-lime no-underline transition-colors hover:border-white hover:text-white"
            >
              {EVENT.email}
            </a>
            <a className={`${cta} lime`} target="_blank" href="mailto:events@igasummit.com">
              Email the partnerships team
              <ArrowUpRight />
            </a>
            <a className={`${cta} bg-white text-deep hover:bg-mist`} href="#teams">
              Meet the teams
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
