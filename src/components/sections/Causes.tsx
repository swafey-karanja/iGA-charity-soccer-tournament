import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { FEATURED_PROJECT as P } from "@/content/causes";

/** True when the photo file is in public/, so missing photos fall back to a placeholder. */
function hasFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

export default function Causes() {
  return (
    <section className="band" id="causes">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">Where your support goes</p>
            <h2>One project, start to finish.</h2>
          </div>
          <p>Every project goes through needs assessment, due diligence and approval before we ask anyone to support it.</p>
        </div>

        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-7 max-[980px]:grid-cols-1">
          <article className="flex flex-col rounded-[18px] bg-deep p-9 text-white max-[480px]:p-6">
            <svg viewBox="0 0 52 52" aria-hidden="true" className="mb-5 size-[52px]">
              <path d="M26 6C18 18 12 26 12 33a14 14 0 0 0 28 0c0-7-6-15-14-27z" fill="#169F40" />
              <path d="M19 34a7 7 0 0 0 7 7" stroke="#BED630" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <p className="mb-3 font-wide text-[12px] font-semibold tracking-[0.12em] text-lime uppercase">{P.tag}</p>
            <h3 className="mb-2 text-[clamp(28px,3vw,40px)] leading-[1.05] text-white">{P.title}</h3>
            {P.location && <p className="mb-4 text-[16px] font-semibold text-[#cfe0d3]">{P.location}</p>}
            <p className="text-[17px] text-[#d9e6dc]">{P.body}</p>
            <dl className="mt-auto grid gap-0 pt-8">
              {P.facts.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-4 border-t border-white/15 py-3 text-[15px]"
                >
                  <dt className="text-[#a9c2b1]">{f.label}</dt>
                  <dd className="text-right font-semibold text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <ol className="grid grid-cols-2 gap-5 max-[480px]:gap-3" aria-label="Project progress photos">
            {P.progress.map((ph, i) => (
              <li key={ph.src} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[repeating-linear-gradient(90deg,#1a3a28_0_32px,#1f4430_32px_64px)]">
                  {hasFile(ph.src) ? (
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(max-width: 480px) 100vw, (max-width: 980px) 50vw, 420px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center p-3 text-center text-[15px] font-semibold text-[#cfe0d3] max-[480px]:pt-10 max-[480px]:text-[13px]">
                      Progress photo coming soon
                    </span>
                  )}
                  <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-lime font-headline text-[17px] text-ink max-[480px]:top-2 max-[480px]:left-2 max-[480px]:size-7 max-[480px]:text-[14px]">
                    {i + 1}
                  </span>
                </div>
                {(ph.caption || ph.date) && (
                  <p className="mt-2.5 text-[15px] text-muted">
                    {ph.caption && <b className="font-semibold text-deep">{ph.caption}</b>}
                    {ph.caption && ph.date && " · "}
                    {ph.date}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-7 border-l-4 border-lime bg-mist px-[22px] py-[18px] text-[16px] text-ink">
          Any amount is welcome. Money for running the event is kept separate from money given to charitable projects,
          and each approved project will have its own published profile.
        </p>
      </div>
    </section>
  );
}
