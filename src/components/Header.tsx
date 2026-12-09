"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/content/event";

/**
 * Transparent over the hero photo; turns solid deep green once the page scrolls.
 * Below 1180px the links move into a menu opened by the button beside "Donate".
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1180 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-[max(5vw,16px)] py-5 backdrop-blur-md transition-[background-color,padding,box-shadow] duration-300 max-[480px]:py-3 ${
        solid ? "bg-deep/90 shadow-[0_6px_24px_rgba(0,0,0,.18)]" : ""
      }`}
    >
      <div className="wrap flex items-center gap-6 max-[480px]:gap-2">
        <a href="#top" className="flex min-w-0 items-center gap-3 text-white no-underline max-[480px]:gap-2">
          <i className="grid size-10 flex-none place-items-center rounded-full bg-lime font-display text-[16px] font-extrabold text-deep not-italic max-[480px]:size-9 max-[480px]:text-[14px]">
            iGA
          </i>
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-[19px] font-extrabold tracking-wide uppercase max-[480px]:text-[15px] max-[360px]:text-[14px]">
              Charity Soccer Tournament
            </span>
            <span className="block text-[13px] text-white/75 max-[480px]:hidden">iGaming AFRIKA Summit · 2027</span>
          </span>
        </a>
        <nav aria-label="Main" className="ml-auto flex gap-1 max-[1180px]:hidden">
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
          className="btn lime min-h-11 px-[22px] text-[18px] tracking-wide max-[1180px]:ml-auto max-[480px]:min-h-10 max-[480px]:px-3.5 max-[480px]:text-[16px]"
          href="#partners"
        >
          Donate
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border-2 border-white/60 text-white transition-colors hover:bg-white/15 min-[1181px]:hidden max-[480px]:size-10"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* menu for phones and tablets */}
      <nav
        id="mobile-nav"
        aria-label="Main"
        inert={!open}
        className={`wrap grid transition-[grid-template-rows,opacity] duration-300 min-[1181px]:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="m-0 grid list-none grid-cols-2 gap-1 overflow-hidden p-0 max-[480px]:grid-cols-1">
          {NAV.map((n, i) => (
            <li key={n.href} className={i === 0 ? "mt-4" : i === 1 ? "mt-4 max-[480px]:mt-0" : ""}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 font-display text-[22px] font-extrabold tracking-wide text-white uppercase no-underline transition-colors hover:bg-white/10 max-[480px]:py-2.5 max-[480px]:text-[20px]"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
