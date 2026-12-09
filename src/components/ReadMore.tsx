"use client";

import { useId, useState } from "react";

/**
 * "Read more" accordion that slides open and closed.
 * The panel animates grid-template-rows 0fr → 1fr, so it works with any content height.
 * Reduced-motion visitors get an instant toggle.
 */
export default function ReadMore({ items }: { items: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="mt-2 border-t border-line pt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[15px] font-bold text-deep hover:text-green"
      >
        {open ? "Show less" : "Read more"}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 text-[15px] text-muted">
            {items.map((d) => (
              <li
                key={d}
                className="relative pl-4 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-lime before:content-['']"
              >
                {d}
              </li>
            ))}
          </ul>
          <a href="#register" className="mt-3 inline-block text-[15px] font-semibold text-green">
            Register interest →
          </a>
        </div>
      </div>
    </div>
  );
}
