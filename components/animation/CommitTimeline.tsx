"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type CommitTimelineProps = {
  children: React.ReactNode;
};

/** Viewport line the rail's tip follows; dots light up as they cross it. */
const READ_LINE = "75%";

/**
 * A git-log style rail down the left of a list. The accent line draws itself as the
 * list scrolls past the read line, and each [data-commit-dot] lights up when reached.
 */
export function CommitTimeline({ children }: CommitTimelineProps): React.ReactElement {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      const fill = root?.querySelector<HTMLElement>("[data-commit-fill]");
      if (!root || !fill) return;

      const dots = gsap.utils.toArray<HTMLElement>("[data-commit-dot]", root);

      if (prefersReducedMotion) {
        gsap.set(fill, { scaleY: 1 });
        dots.forEach((dot) => dot.classList.add("is-active"));
        return;
      }

      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: `top ${READ_LINE}`,
            end: `bottom ${READ_LINE}`,
            scrub: 0.3,
          },
        },
      );

      dots.forEach((dot) => {
        ScrollTrigger.create({
          trigger: dot,
          start: `top ${READ_LINE}`,
          onEnter: () => dot.classList.add("is-active"),
          onLeaveBack: () => dot.classList.remove("is-active"),
        });
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="relative pl-7 sm:pl-10">
      <span aria-hidden className="absolute inset-y-0 left-[5px] w-px bg-line" />
      <span
        aria-hidden
        data-commit-fill
        className="absolute inset-y-0 left-[5px] w-px origin-top bg-accent"
      />
      {children}
    </div>
  );
}
