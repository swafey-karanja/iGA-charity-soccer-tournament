"use client";

import { useSyncExternalStore } from "react";

const pad = (v: number) => String(v).padStart(2, "0");
/** How long after kick-off the "match day" message stays up. */
const MATCH_DAY_MS = 10 * 3600e3;

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
/** Whole seconds, so the snapshot stays stable between ticks. */
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

/** Days / hours / minutes / seconds to kick-off, then a match-day or thank-you message. */
export default function Clock({ targetISO }: { targetISO: string }) {
  // ticks once a second; null on the server so both renders match
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const target = new Date(targetISO).getTime();

  if (now !== null && now >= target) {
    return (
      <div>
        <p className="m-0 font-display text-[34px] leading-[1.1] font-extrabold text-lime">
          {now - target < MATCH_DAY_MS
            ? "Match day is here. Enjoy the football."
            : "Thank you to everyone who played and supported in 2027."}
        </p>
      </div>
    );
  }

  const t = now === null ? null : Math.floor((target - now) / 1000);
  const units: [string, string][] = [
    [t === null ? "--" : String(Math.floor(t / 86400)), "Days"],
    [t === null ? "--" : pad(Math.floor((t % 86400) / 3600)), "Hours"],
    [t === null ? "--" : pad(Math.floor((t % 3600) / 60)), "Minutes"],
    [t === null ? "--" : pad(t % 60), "Seconds"],
  ];

  return (
    <div
      data-clock
      aria-live="off"
      className="grid grid-cols-4 gap-2.5 max-[480px]:grid-cols-[1.35fr_1fr_1fr_1fr] max-[480px]:gap-1.5"
    >
      {units.map(([v, label]) => (
        <div
          key={label}
          className="min-w-[92px] rounded-xl bg-white px-2.5 py-3.5 text-center text-deep max-[820px]:min-w-0 max-[480px]:px-1 max-[480px]:py-2.5"
        >
          <b className="block font-display text-[clamp(40px,5vw,60px)] leading-none font-extrabold tabular-nums max-[480px]:text-[34px]">
            {v}
          </b>
          <span className="text-[14px] font-semibold text-muted">{label}</span>
        </div>
      ))}
    </div>
  );
}
