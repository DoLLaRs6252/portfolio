"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type StaggerChildrenOnScrollProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
};

export function StaggerChildrenOnScroll({
  children,
  className,
  stagger = 0.08,
  y = 28,
  delay = 0,
}: StaggerChildrenOnScrollProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      const targets = Array.from(
        containerRef.current.children,
      ) as HTMLElement[];

      if (targets.length === 0) {
        return;
      }

      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          stagger,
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
      dependencies: [prefersReducedMotion, stagger, y, delay],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
