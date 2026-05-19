"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

type BoxRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function BoxReveal({
  children,
  className,
  delay = 0,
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
          start: "top 80%",
        },
        delay,
      });

      timeline.to(revealBox, {
        xPercent: 0,
        duration: 0.6,
        ease: "power4.out",
      });

      timeline.to(content, {
        opacity: 1,
        duration: 0,
      });

      timeline.to(revealBox, {
        xPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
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
      <div className="reveal-content">{children}</div>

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
