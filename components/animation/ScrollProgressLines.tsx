"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type ScrollProgressLinesProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Fills each [data-card-progress] line top-to-bottom as its card (closest <article>)
 * is read, so the reader can see how far through each project they are.
 */
export function ScrollProgressLines({
  children,
  className,
}: ScrollProgressLinesProps): React.ReactElement {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      gsap.utils.toArray<HTMLElement>("[data-card-progress]", root).forEach((line) => {
        if (prefersReducedMotion) {
          gsap.set(line, { scaleY: 0 });
          return;
        }

        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line.closest("article") ?? line,
              start: "top 70%",
              end: "bottom 70%",
              scrub: 0.3,
            },
          },
        );
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
