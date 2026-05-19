"use client";

import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TextRevealProps = {
  text: string;
  className?: string;
};

export function TextReveal({
  text,
  className,
}: TextRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  const characters = useMemo(() => {
    return text.split("");
  }, [text]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) {
        return;
      }

      gsap.fromTo(
        ".reveal-char",
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.03,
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
      className={`flex flex-wrap ${className ?? ""}`}
    >
      {characters.map((character, index) => (
        <span
          key={`${character}-${index}`}
          className="reveal-char whitespace-pre"
        >
          {character}
        </span>
      ))}
    </div>
  );
}