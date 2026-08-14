"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ScrubFadeDirection = "up" | "down";

type ScrubFadeOnScrollProps = {
  children: React.ReactNode;
  className?: string;
  direction?: ScrubFadeDirection;
};

export function ScrubFadeOnScroll({
  children,
  className,
  direction = "up",
}: ScrubFadeOnScrollProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      const initialY = direction === "up" ? 80 : -80;

      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: initialY,
        },
        {
          opacity: 1,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: containerRef.current,

            start: "top bottom",
            end: "top center",

            scrub: true,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, direction],
    },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
