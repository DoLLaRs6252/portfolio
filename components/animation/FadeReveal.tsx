"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FadeRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function FadeReveal({
  children,
  className,
}: FadeRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          delay: 0.2,
          ease: "power3.out",
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion],
    },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}