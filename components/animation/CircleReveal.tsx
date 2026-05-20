"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CircleRevealProps = {
  children?: React.ReactNode;
  className?: string;
  backgroundColor?: string;
};

export function CircleReveal({
  children,
  className = "",
  backgroundColor,
}: CircleRevealProps): React.ReactElement {
  const circleRef = useRef<HTMLDivElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        prefersReducedMotion ||
        !circleRef.current ||
        !containerRef.current
      ) {
        return;
      }

      const circle = circleRef.current;

      const viewportDiagonal = Math.sqrt(
        window.innerWidth ** 2 + window.innerHeight ** 2,
      );

      const initialSize = 60;

      const scaleValue = viewportDiagonal / initialSize * 2;

      gsap.fromTo(
        circle,
        {
          scale: 1,
          opacity: 0,
        },
        {
          scale: scaleValue,
          opacity: 1,
          ease: "none",

          scrollTrigger: {
            trigger: containerRef.current,

            start: "top top",

            end: "+=2500",

            scrub: 1,

            pin: true,

            pinSpacing: true,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion],
    },
  );

  return (
    <section
      ref={containerRef}
      className={`
        relative
        min-h-screen
        overflow-hidden
        ${className}
      `}
    >
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          pointer-events-none
          z-50
        "
      >
        <div
          ref={circleRef}
          className={`
            rounded-full
            will-change-transform
            ${backgroundColor ?? ""}
          `}
          style={{
            width: 60,
            height: 60,
            backgroundColor:
              backgroundColor == null
                ? "var(--background)"
                : undefined,
          }}
        />
      </div>

      {children}
    </section>
  );
}