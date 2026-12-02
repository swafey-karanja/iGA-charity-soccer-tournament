"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Smooth, inertia-style scrolling for the whole site (Lenis).
 * - `lerp`: how quickly scrolling catches up with the input. Lower feels floatier, higher feels snappier.
 * - `anchors`: in-page links (#about, #teams…) glide to their section; the sticky-header gap comes from `scroll-padding-top` in globals.css.
 * - Visitors who ask for reduced motion get normal, instant scrolling (`respectReducedMotion` is on by default).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        anchors: true,
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
