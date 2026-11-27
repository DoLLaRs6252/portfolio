"use client";

import { Fragment, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { BrandMark } from "@/components/ui/BrandMark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type VelocityMarqueeProps = {
  items: readonly string[];
  /** Seconds for one full loop at rest. */
  duration?: number;
  className?: string;
};

const MAX_BOOST = 5;
const VELOCITY_PER_BOOST = 400;

/**
 * Endless horizontal ticker. Scrolling speeds it up and flips it to follow the scroll
 * direction, then it eases back to its resting pace.
 */
export function VelocityMarquee({
  items,
  duration = 40,
  className = "",
}: VelocityMarqueeProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const track = trackRef.current;
      if (prefersReducedMotion || !track) return;

      // The track holds two identical halves, so -50% lands exactly where it started.
      const loop = gsap.to(track, {
        xPercent: -50,
        duration,
        ease: "none",
        repeat: -1,
      });

      let direction = 1;
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          direction = self.direction;
          const boost = Math.min(
            MAX_BOOST,
            1 + Math.abs(self.getVelocity()) / VELOCITY_PER_BOOST,
          );
          gsap.to(loop, {
            timeScale: boost * direction,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: direction, duration: 1.2, ease: "power2.out" });
            },
          });
        },
      });

      return () => trigger.kill();
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, duration], revertOnUpdate: true },
  );

  const half = (copy: number): React.ReactElement => (
    <div aria-hidden={copy > 0} className="flex shrink-0 items-center">
      {items.map((item) => (
        <Fragment key={`${copy}-${item}`}>
          <span className="px-[0.35em] whitespace-nowrap">{item}</span>
          <BrandMark className="size-[0.35em] shrink-0 text-accent" />
        </Fragment>
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {half(0)}
        {half(1)}
      </div>
    </div>
  );
}
