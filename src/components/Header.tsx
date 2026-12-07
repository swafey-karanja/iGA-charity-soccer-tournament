"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/content/event";

/** Transparent over the hero photo; turns solid deep green once the page scrolls. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-[max(5vw,16px)] transition-[background-color,padding,box-shadow] duration-300 ${
        scrolled ? "bg-deep/75 py-5 shadow-[0_6px_24px_rgba(0,0,0,.18)] backdrop-blur-md" : "backdrop-blur-md py-5"
      }`}
    >
      <div className="wrap flex items-center gap-6 max-[480px]:gap-2.5">
        <a href="#top" className="flex items-center gap-3 text-white no-underline">
          <i className="grid size-10 flex-none place-items-center rounded-full bg-lime font-display text-[16px] font-extrabold text-deep not-italic">
            iGA
          </i>
          <span className="leading-tight">
            <span className="block font-display text-[19px] font-extrabold tracking-wide uppercase max-[480px]:text-[16px]">
              Charity Tournament
            </span>
            <span className="block text-[13px] text-white/75 max-[480px]:hidden">iGaming AFRIKA Summit · 2027</span>
          </span>
        </a>
        <nav aria-label="Main" className="ml-auto flex flex-wrap gap-1 max-[960px]:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-[17px] font-semibold text-white/85 no-underline transition-colors hover:bg-white/15 hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          className="btn lime min-h-11 px-[22px] text-[18px] max-[960px]:ml-auto max-[480px]:px-3.5 tracking-wide"
          href="#partners"
        >
          Donate
        </a>
      </div>
    </header>
  );
}
