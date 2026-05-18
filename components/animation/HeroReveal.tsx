"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type HeroRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function HeroReveal({
  children,
  className,
}: HeroRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      gsap.from(containerRef.current, {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
