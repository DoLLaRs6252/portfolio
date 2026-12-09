"use client";

import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Draggable, gsap } from "@/lib/gsap";
import { hasFinePointer } from "@/lib/pointer";

type SpringDragOptions = {
  /** Elements inside the container that can be dragged. */
  selector: string;
  /** Ancestor raised above its siblings while one of its elements is dragged. */
  raiseSelector?: string;
};

const MAX_TILT_DEGREES = 14;

/**
 * Lets mouse users drag matching elements anywhere; on release they spring back home
 * with an elastic wobble. Touch screens keep normal scrolling, and reduced motion
 * turns the effect off.
 */
export function useSpringDrag(
  containerRef: React.RefObject<HTMLElement | null>,
  { selector, raiseSelector }: SpringDragOptions,
): void {
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion || !hasFinePointer()) {
        return;
      }

      const raised = (target: Element): HTMLElement | null =>
        raiseSelector ? target.closest<HTMLElement>(raiseSelector) : null;

      const draggables = Draggable.create(gsap.utils.toArray<HTMLElement>(selector, container), {
        type: "x,y",
        cursor: "grab",
        activeCursor: "grabbing",
        // Hybrid devices match hover:hover + pointer:fine but still receive touch;
        // keep drag mouse-oriented and let touch scroll the page.
        allowEventDefault: true,
        onPressInit() {
          const event = this.pointerEvent;
          const isTouch =
            ("pointerType" in event && event.pointerType === "touch") ||
            event.type.startsWith("touch");
          if (isTouch) {
            this.endDrag(event);
          }
        },
        onPress() {
          const lift = raised(this.target);
          if (lift) gsap.set(lift, { zIndex: 20 });
          gsap.killTweensOf(this.target);
        },
        onDrag() {
          gsap.to(this.target, {
            rotation: gsap.utils.clamp(-MAX_TILT_DEGREES, MAX_TILT_DEGREES, this.deltaX * 1.5),
            duration: 0.2,
            overwrite: "auto",
          });
        },
        onRelease() {
          const target = this.target;
          gsap.to(target, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1.1,
            ease: "elastic.out(1, 0.35)",
            onComplete: () => {
              const lift = raised(target);
              if (lift) gsap.set(lift, { clearProps: "zIndex" });
            },
          });
        },
      });

      draggables.forEach((draggable) => {
        gsap.set(draggable.target, { touchAction: "pan-y" });
      });

      return () => draggables.forEach((draggable) => draggable.kill());
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, selector, raiseSelector], revertOnUpdate: true },
  );
}
