"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getTickEmphasis } from "@/lib/tickRail";

const TICK_COUNT = 40;

/**
 * Ruler of ticks on the right edge; the ticks around the current scroll position
 * grow. Blend mode keeps it legible over both cream and espresso sections.
 */
export function ScrollTickRail(): React.ReactElement {
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const rail = railRef.current;
      if (!rail || prefersReducedMotion) return;

      const ticks = gsap.utils.toArray<HTMLElement>("[data-tick]", rail);
      const render = (progress: number): void => {
        ticks.forEach((tick, index) => {
          const emphasis = getTickEmphasis(index, ticks.length, progress);
          gsap.set(tick, {
            scaleX: 0.35 + 0.65 * emphasis,
            opacity: 0.35 + 0.65 * emphasis,
          });
        });
      };

      render(0);
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => render(self.progress),
      });
    },
    { scope: railRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div
      ref={railRef}
      aria-hidden
      className="pointer-events-none fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-end gap-[5px] mix-blend-difference md:flex"
    >
      {Array.from({ length: TICK_COUNT }, (_, index) => (
        <span key={index} data-tick className="block h-px w-6 origin-right bg-cream" />
      ))}
    </div>
  );
}
