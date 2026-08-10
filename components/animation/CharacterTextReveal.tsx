"use client";

import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function CharacterTextReveal({
  text,
  className,
  delay = 0,
}: TextRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  const lines = useMemo(() => {
    return text.split("\n");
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
          delay,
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
    <div ref={containerRef} className={`flex flex-col ${className ?? ""}`}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-nowrap">
          {line.split("").map((character, charIndex) => (
            <span
              key={`${lineIndex}-${charIndex}`}
              className="reveal-char inline-block whitespace-pre"
            >
              {character}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
