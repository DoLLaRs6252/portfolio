"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TitleRevealProps = {
  text: string;
};

export function AnimatedTitleReveal({
  text = "",
}: TitleRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const chars = gsap.utils.toArray<HTMLElement>(
        ".reveal-char",
        containerRef.current,
      );

      if (prefersReducedMotion) {
        gsap.set(chars, { opacity: 1, y: 0, filter: "blur(0px)" });
        return;
      }

      gsap.set(chars, {
        opacity: 0,
        y: 12,
        filter: "blur(8px)",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
      });

      timeline.to(chars, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.04,
        duration: 0.4,
        ease: "power2.out",
      });
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, text],
    },
  );

  return (
    <span ref={containerRef}>
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="reveal-char inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
