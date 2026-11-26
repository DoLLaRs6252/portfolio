"use client";

import { useEffect } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { isNearBox, type Point } from "@/lib/cursorGlow";

/** Matches the gradient in `.glow-surface`: 26rem circle fading out by 65%. */
const GLOW_REACH_PX = 0.65 * 26 * 16;

/**
 * Feeds the mouse position to every `.glow-surface` near it as --glow-x/--glow-y,
 * relative to that surface, so its background light sits under the cursor. Each
 * surface paints its own light behind its content, so text is never tinted, and
 * neighbouring surfaces line up without seams. Updates only on mouse movement (never
 * on scroll), skips touch input per event, hides when the mouse leaves the window,
 * and is off with reduced motion.
 */
export function useCursorGlow(selector = ".glow-surface"): void {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const surfaces = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (surfaces.length === 0) return;

    const lit = new Set<HTMLElement>();
    let pointer: Point | null = null;
    let frame = 0;

    const darken = (surface: HTMLElement): void => {
      surface.style.removeProperty("--glow-x");
      surface.style.removeProperty("--glow-y");
      lit.delete(surface);
    };

    const paint = (): void => {
      frame = 0;
      for (const surface of surfaces) {
        const box = surface.getBoundingClientRect();
        if (!pointer || !isNearBox(box, pointer, GLOW_REACH_PX)) {
          if (lit.has(surface)) darken(surface);
          continue;
        }
        surface.style.setProperty("--glow-x", `${pointer.x - box.left}px`);
        surface.style.setProperty("--glow-y", `${pointer.y - box.top}px`);
        lit.add(surface);
      }
    };

    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const handleMove = (event: PointerEvent): void => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const hide = (): void => {
      pointer = null;
      schedule();
    };
    const handleMouseOut = (event: MouseEvent): void => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("blur", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("blur", hide);
      surfaces.forEach(darken);
    };
  }, [prefersReducedMotion, selector]);
}
