"use client";

import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useLoading } from "@/lib/LoadingContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  /** Wait for site loader before playing (hero entrance). */
  waitForLoader?: boolean;
};

export function CharacterTextReveal({
  text,
  className,
  delay = 0,
  waitForLoader = false,
}: TextRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isLoading } = useLoading();

  const lines = useMemo(() => text.split("\n"), [text]);
  const shouldPlay = !waitForLoader || !isLoading;

  useGSAP(
    () => {
      if (!containerRef.current) {
        return;
      }

      const chars = gsap.utils.toArray<HTMLElement>(
        ".reveal-char",
        containerRef.current,
      );

      if (prefersReducedMotion) {
        gsap.set(chars, { yPercent: 0, opacity: 1 });
        return;
      }

      if (!shouldPlay) {
        gsap.set(chars, { yPercent: 115, opacity: 1 });
        return;
      }

      gsap.set(chars, { yPercent: 115, opacity: 1 });

      gsap.to(chars, {
        yPercent: 0,
        duration: 1.05,
        delay,
        ease: "power4.out",
        stagger: 0.028,
      });
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, shouldPlay, delay, text],
    },
  );

  return (
    <div ref={containerRef} className={`flex flex-col ${className ?? ""}`}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-nowrap">
          {line.split("").map((character, charIndex) => (
            <span
              key={`${lineIndex}-${charIndex}`}
              className="inline-block overflow-hidden"
            >
              <span className="reveal-char inline-block whitespace-pre will-change-transform">
                {character}
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
