"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CircleRevealProps = {
  children?: React.ReactNode;
  className?: string;
  backgroundColor?: string;
};

export function CircleReveal({
  children,
  className = "",
  backgroundColor,
}: CircleRevealProps): React.ReactElement {
  const circleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !circleRef.current || !containerRef.current) {
        return;
      }

      const circle = circleRef.current;
      const container = containerRef.current;

      // Get viewport dimensions
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const diagonal = Math.sqrt(vw * vw + vh * vh) * 1.5;

      gsap.fromTo(
        circle,
        {
          width: 60,
          height: 60,
          opacity: 0,
        },
        {
          width: diagonal,
          height: diagonal,
          opacity: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=100%",
            scrub: 1.5,
            pin: true,
            pinSpacing: true,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion],
    },
  );

  return (
    <div
      ref={containerRef}
      className={`relative z-0 min-h-screen overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
        <div
          ref={circleRef}
          className={`rounded-full ${backgroundColor || ""}`}
          style={{
            width: 60,
            height: 60,
            backgroundColor: !backgroundColor ? "var(--background)" : undefined,
          }}
        />
      </div>
      {children}
    </div>
  );
}
