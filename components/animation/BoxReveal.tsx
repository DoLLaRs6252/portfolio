"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

type BoxRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function BoxReveal({
  children,
  className,
}: BoxRevealProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const revealBox = containerRef.current.querySelector(".reveal-box");

      const content = containerRef.current.querySelector(".reveal-content");

      if (!revealBox || !content) return;

      gsap.set(revealBox, {
        xPercent: 100,
      });

      gsap.set(content, {
        opacity: 0,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,

          start: "top 85%",
          end: "top 45%",

          scrub: true,
        },
      });

      timeline.to(revealBox, {
        xPercent: 0,
        ease: "none",
      });

      timeline.to(content, {
        opacity: 1,
        duration: 0,
      });

      timeline.to(revealBox, {
        xPercent: -100,
        ease: "none",
      });
    },
    {
      scope: containerRef,
    },
  );

  return (
    <div
      ref={containerRef}
      className={`
        relative
        overflow-hidden
        inline-block
        ${className ?? ""}
      `}
    >
      <div className="reveal-content">
        {children}
      </div>

      <div
        className="
          reveal-box
          absolute
          inset-0
          z-10
          bg-red-500
        "
      />
    </div>
  );
}