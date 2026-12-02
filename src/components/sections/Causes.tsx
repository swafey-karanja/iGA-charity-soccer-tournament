import type { ReactNode } from "react";
import { CAUSES, type CauseIcon } from "@/content/causes";

const ICONS: Record<CauseIcon, ReactNode> = {
  water: (
    <>
      <path d="M26 6C18 18 12 26 12 33a14 14 0 0 0 28 0c0-7-6-15-14-27z" fill="#169F40" />
      <path d="M19 34a7 7 0 0 0 7 7" stroke="#BED630" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  education: (
    <>
      <path d="M4 20 26 10l22 10-22 10z" fill="#1A3A28" />
      <path d="M14 25v10c6 5 18 5 24 0V25l-12 5z" fill="#169F40" />
      <path d="M46 21v12" stroke="#BED630" strokeWidth="3" />
    </>
  ),
  health: (
    <>
      <rect x="8" y="8" width="36" height="36" rx="8" fill="#169F40" />
      <path d="M26 16v20M16 26h20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  community: (
    <>
      <circle cx="18" cy="20" r="8" fill="#1A3A28" />
      <circle cx="34" cy="20" r="8" fill="#169F40" />
      <path d="M6 44c2-9 7-13 12-13s10 4 12 13zM22 44c2-9 7-13 12-13s10 4 12 13z" fill="#BED630" />
    </>
  ),
};

export default function Causes() {
  return (
    <section className="band" id="causes">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">What we support</p>
            <h2>Water. Learning. Health.</h2>
          </div>
          <p>Every project goes through needs assessment, due diligence and approval before we ask anyone to support it.</p>
        </div>
        <div className="grid grid-cols-4 border-t-[3px] border-deep max-[980px]:grid-cols-2 max-[480px]:grid-cols-1">
          {CAUSES.map((c) => (
            <div
              key={c.title}
              className="border-r border-line pt-6 pr-[22px] pb-[26px] last:border-r-0 min-[981px]:not-first:pl-[22px] max-[980px]:border-b max-[980px]:px-[18px] max-[980px]:py-[22px] max-[980px]:even:border-r-0 max-[480px]:border-r-0"
            >
              <svg viewBox="0 0 52 52" aria-hidden="true" className="mb-3.5 size-[52px]">
                {ICONS[c.icon]}
              </svg>
              <h3 className="mb-2 text-deep">{c.title}</h3>
              <p className="text-[16px] text-muted">{c.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-7 border-l-4 border-lime bg-mist px-[22px] py-[18px] text-[16px] text-ink">
          Any amount is welcome. Money for running the event is kept separate from money given to charitable projects,
          and each approved project will have its own published profile.
        </p>
      </div>
    </section>
  );
}
