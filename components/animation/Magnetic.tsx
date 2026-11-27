"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type MagneticProps = {
  children: React.ReactNode;
  /** Share of the cursor's offset from centre the content follows (0–1). */
  strength?: number;
  className?: string;
};

type MoveTo = { x: gsap.QuickToFunc; y: gsap.QuickToFunc };

/** Pulls its content toward a mouse cursor while hovered, then springs back. Touch is ignored. */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: MagneticProps): React.ReactElement {
  const containerRef = useRef<HTMLSpanElement>(null);
  const moveToRef = useRef<MoveTo | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (prefersReducedMotion || !container) return;

      moveToRef.current = {
        x: gsap.quickTo(container, "x", { duration: 0.5, ease: "power3.out" }),
        y: gsap.quickTo(container, "y", { duration: 0.5, ease: "power3.out" }),
      };

      return () => {
        moveToRef.current = null;
        gsap.killTweensOf(container);
      };
    },
    { scope: containerRef, dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>): void => {
    if (event.pointerType !== "mouse" || !moveToRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    moveToRef.current.x((event.clientX - (rect.left + rect.width / 2)) * strength);
    moveToRef.current.y((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = (event: React.PointerEvent<HTMLSpanElement>): void => {
    if (!moveToRef.current) return;
    gsap.to(event.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
      overwrite: true,
    });
  };

  return (
    <span
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </span>
  );
}
