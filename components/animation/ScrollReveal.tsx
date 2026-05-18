"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerSelector?: string;
  stagger?: number;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  staggerSelector,
  stagger = 0.1,
}: ScrollRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      const targets = staggerSelector
        ? containerRef.current.querySelectorAll(staggerSelector)
        : containerRef.current;

      gsap.from(targets, {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        delay,
        stagger: staggerSelector ? stagger : 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, delay, staggerSelector, stagger] },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
