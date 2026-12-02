import Image from "next/image";
import { EVENT } from "@/content/event";
import { HERO_INSET_PHOTO, HERO_PHOTO } from "@/content/gallery";

/** Round lime badge with the match date and text running around its edge. */
function DateBadge() {
  return (
    <div
      role="img"
      aria-label={`Match day: ${EVENT.dateLong}, ${EVENT.city}`}
      className="absolute top-[clamp(40px,7%,64px)] -right-3 grid size-[clamp(112px,11vw,150px)] place-items-center rounded-full bg-lime text-deep shadow-[0_10px_30px_rgba(16,36,26,.25)] max-[820px]:right-3"
    >
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
        <defs>
          <path id="badge-ring" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text className="fill-deep font-sans text-[8.4px] font-bold tracking-[.22em] uppercase">
          <textPath href="#badge-ring">Thursday · Matchday · {EVENT.city} ·</textPath>
        </text>
      </svg>
      <div className="text-center leading-none">
        <span className="block font-display text-[clamp(30px,3vw,42px)] font-extrabold">6</span>
        <span className="mt-1 block font-display text-[clamp(13px,1.2vw,16px)] font-bold tracking-wide uppercase">
          May 27
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="band bg-white pt-[clamp(36px,5vw,72px)]">
      <div className="wrap grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-[clamp(32px,5vw,72px)] max-[820px]:grid-cols-1">
        <div>
          <p className="eyebrow">Charity football tournament · {EVENT.city}</p>
          <h1 className="text-[clamp(60px,9vw,128px)] text-deep">
            <i className="nt">iGA</i> Charity<span className="block text-green">Tournament 2027</span>
          </h1>
          <p className="mt-[22px] max-w-[32em] text-[19px] text-muted">
            A day of seven-a-side football in {EVENT.city} that brings former national-team players, coaches and iGA
            Summit delegates onto one pitch to raise funds for water, education and health projects.
          </p>
          <div className="ctas">
            <a className="btn group bg-deep text-white hover:bg-green" href="#partners">
              Become a partner
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a className="btn sec" href="#matchday">
              Matchday details
            </a>
          </div>
        </div>

        {/* photo stack: arched main photo, date badge, inset photo */}
        <div className="relative max-[820px]:mx-auto max-[820px]:w-full max-[820px]:max-w-[520px]">
          <div className="relative aspect-[3/4] overflow-hidden [border-radius:clamp(120px,14vw,220px)_clamp(120px,14vw,220px)_24px_24px] max-[820px]:aspect-[4/5]">
            <Image
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              priority
              sizes="(max-width: 820px) 100vw, 45vw"
              className="object-cover"
              style={{ objectPosition: HERO_PHOTO.position }}
            />
          </div>
          <DateBadge />
          <div className="absolute bottom-[clamp(32px,8%,56px)] -left-[clamp(16px,3.5vw,48px)] aspect-square w-[44%] overflow-hidden rounded-[22px] border-[5px] border-white shadow-[0_14px_36px_rgba(16,36,26,.28)] max-[820px]:left-3">
            <Image
              src={HERO_INSET_PHOTO.src}
              alt={HERO_INSET_PHOTO.alt}
              fill
              sizes="(max-width: 820px) 45vw, 20vw"
              className="object-cover"
              style={{ objectPosition: HERO_INSET_PHOTO.position }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
