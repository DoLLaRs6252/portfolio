"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

type FlickerTitleRevealProps = {
  text: string;
};

export function FlickerTitleReveal({
  text = "",
}: FlickerTitleRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const chars = gsap.utils.toArray<HTMLElement>(
        ".reveal-char",
        containerRef.current,
      );

      gsap.set(chars, {
        opacity: 0,
        y: 12,
        filter: "blur(8px)",
      });

      const shuffledChars = [...chars]
        .filter((char) => char.textContent?.trim())
        .sort(() => Math.random() - 0.5);

      const randomChars = shuffledChars.slice(0, 3);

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

      timeline.to(randomChars, {
        keyframes: [
          {
            color: "var(--accent)",
            textShadow:
              "0 0 12px color-mix(in srgb, var(--accent) 60%, transparent)",
          },
          {
            color: "inherit",
            textShadow: "none",
          },
          {
            color: "var(--accent)",
            textShadow:
              "0 0 12px color-mix(in srgb, var(--accent) 60%, transparent)",
          },
          {
            color: "inherit",
            textShadow: "none",
          },
        ],
        stagger: 0.08,
        duration: 0.9,
        ease: "none",
      });
    },
    {
      scope: containerRef,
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
