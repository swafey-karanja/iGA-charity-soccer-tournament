"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gives every `[data-eq]` element inside it the same min-height (the tallest one's natural height),
 * re-measured whenever the container resizes. Used so the partnership cards line up while their
 * "Read more" panels are closed; an opened panel still grows only its own card.
 */
export default function EqualHeights({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const els = [...root.querySelectorAll<HTMLElement>("[data-eq]")];
        els.forEach((el) => (el.style.minHeight = ""));
        const max = Math.max(...els.map((el) => el.offsetHeight));
        els.forEach((el) => (el.style.minHeight = `${max}px`));
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
