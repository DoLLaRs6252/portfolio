"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type ScrollParallaxXProps = {
  children: React.ReactNode;
  /** Horizontal offset reached when the enclosing section has scrolled out, e.g. "-12vw". */
  distance: string;
  className?: string;
};

/** Drifts its content sideways, scrubbed to the enclosing <section> scrolling out of view. */
export function ScrollParallaxX({
  children,
  distance,
  className,
}: ScrollParallaxXProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (prefersReducedMotion || !container) return;

      gsap.to(container, {
        x: distance,
        ease: "none",
        scrollTrigger: {
          trigger: container.closest("section") ?? container,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, distance], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
