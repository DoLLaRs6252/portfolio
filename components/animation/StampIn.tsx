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
  const stampRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      const stamp = stampRef.current;
      if (!root || !stamp || prefersReducedMotion) return;

      gsap.fromTo(
        stamp,
        { autoAlpha: 0, scale: 2.2, rotation: -12 },
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          // Wait for the row around it to fade in, then lower slowly and hit hard.
          delay: 0.3,
          duration: 0.55,
          ease: "power4.in",
          // The still wrapper is the trigger, so the stamp's own scale and tilt can't
          // push the start point down the page.
          scrollTrigger: { trigger: root, start: "top 90%", toggleActions: "play none none none" },
          onComplete: () => {
            gsap.fromTo(stamp, { scale: 0.94 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
          },
        },
      );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className={className}>
      <div ref={stampRef}>{children}</div>
    </div>
  );
}
