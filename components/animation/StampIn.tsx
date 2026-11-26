"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type StampInProps = {
  children: React.ReactNode;
  className?: string;
};

/** Slams its content down like a rubber stamp the first time it scrolls into view. */
export function StampIn({ children, className }: StampInProps): React.ReactElement {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion) return;

      gsap.fromTo(
        root,
        { autoAlpha: 0, scale: 2.2, rotation: -12 },
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          duration: 0.4,
          ease: "power4.in",
          scrollTrigger: { trigger: root, start: "top 85%", toggleActions: "play none none none" },
          onComplete: () => {
            gsap.fromTo(root, { scale: 0.94 }, { scale: 1, duration: 0.4, ease: "back.out(3)" });
          },
        },
      );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
