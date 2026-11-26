"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * One soft terracotta light that follows the mouse across the whole page. It blends
 * with `lighten`, so it only shows where the page is darker than the light itself: the
 * espresso sections glow, while cream sections stay untouched, with no seams between
 * neighbouring dark sections. Moved with transforms (no repaint) and mouse-only.
 */
export function CursorGlow(): React.ReactElement {
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const glow = glowRef.current;
      if (!glow || !window.matchMedia(FINE_POINTER).matches) return;

      const half = glow.offsetWidth / 2;
      const duration = prefersReducedMotion ? 0 : 0.35;
      const moveX = gsap.quickTo(glow, "x", { duration, ease: "power3.out" });
      const moveY = gsap.quickTo(glow, "y", { duration, ease: "power3.out" });
      let isShown = false;

      const handleMove = (event: PointerEvent): void => {
        if (event.pointerType !== "mouse") return;
        if (!isShown) {
          gsap.set(glow, { x: event.clientX - half, y: event.clientY - half });
          gsap.to(glow, { autoAlpha: 1, duration: 0.4, overwrite: "auto" });
          isShown = true;
        }
        moveX(event.clientX - half);
        moveY(event.clientY - half);
      };
      const handleLeave = (): void => {
        isShown = false;
        gsap.to(glow, { autoAlpha: 0, duration: 0.4, overwrite: "auto" });
      };

      window.addEventListener("pointermove", handleMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", handleLeave);
      return () => {
        window.removeEventListener("pointermove", handleMove);
        document.documentElement.removeEventListener("pointerleave", handleLeave);
      };
    },
    { dependencies: [prefersReducedMotion] },
  );

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none invisible fixed top-0 left-0 z-[35] size-[52rem] opacity-0 mix-blend-lighten [background:radial-gradient(circle_closest-side,color-mix(in_srgb,var(--terracotta-light)_18%,transparent),transparent_65%)]"
    />
  );
}
