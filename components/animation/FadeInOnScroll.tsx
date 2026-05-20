"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FadeRevealDirection = "up" | "down";

type FadeRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: FadeRevealDirection;
};

export function FadeInOnScroll({
  children,
  className,
  delay = 0,
  direction = "up",
}: FadeRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      const initialY = direction === "up" ? 24 : -24;

      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: initialY,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay,
          ease: "power3.out",

          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, direction, delay],
    },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
