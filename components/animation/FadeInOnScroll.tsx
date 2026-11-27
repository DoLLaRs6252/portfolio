"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FadeInDirection = "up" | "down";

type FadeInOnScrollProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: FadeInDirection;
};

export function FadeInOnScroll({
  children,
  className,
  delay = 0,
  direction = "up",
}: FadeInOnScrollProps): React.ReactElement {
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
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
