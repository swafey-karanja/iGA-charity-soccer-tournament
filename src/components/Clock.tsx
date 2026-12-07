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
        <p className="m-0 font-display text-[28px] leading-[1.1] font-extrabold text-lime">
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
      className="grid grid-cols-4 gap-2 max-[400px]:grid-cols-[1.3fr_1fr_1fr_1fr] max-[400px]:gap-1.5"
    >
      {units.map(([v, label]) => (
        <div
          key={label}
          className="rounded-xl border border-white/15 bg-white/10 px-1 py-3 text-center text-white"
        >
          <b className="block font-display text-[clamp(30px,3vw,40px)] leading-none font-extrabold tabular-nums">
            {v}
          </b>
          <span className="mt-1 block text-[12px] font-semibold tracking-wide text-white/70 uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}
