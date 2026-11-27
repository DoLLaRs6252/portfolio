"use client";

import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const GLYPHS = "01<>/{}[]=+*#_";

type ScrambleOptions = {
  /** Elements inside the container whose text gets decoded. */
  selector: string;
  /** Delay between consecutive elements, in seconds. */
  stagger?: number;
};

/**
 * When the container scrolls into view, each matching element's text "decodes" from
 * random code glyphs into the real word. Widths are pinned during the effect so the
 * row never reflows. Skipped entirely with reduced motion.
 */
export function useScrambleOnScroll(
  containerRef: React.RefObject<HTMLElement | null>,
  { selector, stagger = 0.06 }: ScrambleOptions,
): void {
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion) return;

      const targets = gsap.utils.toArray<HTMLElement>(selector, container);
      const finalTexts = targets.map((target) => target.textContent ?? "");

      ScrollTrigger.create({
        trigger: container,
        start: "top 85%",
        once: true,
        onEnter: () => {
          targets.forEach((target, index) => {
            gsap.set(target, {
              width: target.offsetWidth,
              whiteSpace: "nowrap",
              overflow: "hidden",
            });
            gsap.to(target, {
              duration: 0.9,
              delay: index * stagger,
              ease: "none",
              scrambleText: {
                text: finalTexts[index],
                chars: GLYPHS,
                revealDelay: 0.3,
                speed: 0.6,
              },
              onComplete: () => {
                gsap.set(target, { clearProps: "width,whiteSpace,overflow" });
              },
            });
          });
        },
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, selector, stagger], revertOnUpdate: true },
  );
}
