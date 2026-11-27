"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

const SLIDE_SECONDS = 0.6;

type RotatingWordsProps = {
  words: readonly string[];
  /** Seconds each word stays before the next slides in. */
  holdSeconds?: number;
  className?: string;
};

/**
 * Cycles words in one slot, each sliding up out of view as the next slides in.
 * All words share a grid cell so the slot is as wide as the longest word and the
 * line never reflows. Before hydration (and with reduced motion) only the first shows.
 */
export function RotatingWords({
  words,
  holdSeconds = 1.8,
  className = "",
}: RotatingWordsProps): React.ReactElement {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion || words.length < 2) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-word]", container);
      gsap.set(items, { opacity: 1, yPercent: 110 });
      gsap.set(items[0], { yPercent: 0 });

      // Chained delayed calls rather than a repeating timeline: each swap only
      // touches the outgoing and incoming word, so the loop seam can't desync.
      let index = 0;
      let pending: gsap.core.Tween | null = null;
      const swap = (): void => {
        const current = items[index];
        index = (index + 1) % items.length;
        gsap.to(current, { yPercent: -110, duration: SLIDE_SECONDS, ease: "power3.inOut" });
        gsap.fromTo(
          items[index],
          { yPercent: 110 },
          { yPercent: 0, duration: SLIDE_SECONDS, ease: "power3.inOut" },
        );
        pending = gsap.delayedCall(holdSeconds + SLIDE_SECONDS, swap);
      };
      pending = gsap.delayedCall(holdSeconds, swap);

      return () => {
        pending?.kill();
        gsap.killTweensOf(items);
      };
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, words, holdSeconds], revertOnUpdate: true },
  );

  return (
    <span
      ref={containerRef}
      aria-hidden
      className={`inline-grid overflow-hidden pb-[0.12em] align-top ${className}`}
    >
      {words.map((word, index) => (
        <span
          key={word}
          data-word
          className={`col-start-1 row-start-1 whitespace-nowrap ${index > 0 ? "opacity-0" : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
