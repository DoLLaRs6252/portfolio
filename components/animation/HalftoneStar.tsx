"use client";

import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BRAND_STAR_PATH } from "@/lib/brandPalette";
import {
  createHalftoneDots,
  hashNoise,
  rotateAround,
  stepDot,
  type DotPhysics,
  type HalftoneDot,
  type Point,
} from "@/lib/halftone";

type HalftoneStarProps = {
  className?: string;
};

const SPACING = 5;
/** Below this the grid is too coarse to read as a star, so nothing is drawn. */
const MIN_SIZE = 64;
const STAR_VIEWBOX = 32;
const ROTATION_PER_FRAME = 0.0012;
const PHYSICS: DotPhysics = {
  stiffness: 0.06,
  damping: 0.84,
  repelRadius: 90,
  repelStrength: 2.6,
};

/** Rasterises the brand star and returns a shaded intensity field (bright centre, softer tips). */
function sampleStar(width: number, height: number): (x: number, y: number) => number {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  const context = canvas.getContext("2d");
  if (!context) return () => 0;

  const scale = (Math.min(width, height) / STAR_VIEWBOX) * 0.98;
  const centerX = width / 2;
  const centerY = height / 2;
  context.setTransform(
    scale,
    0,
    0,
    scale,
    centerX - (STAR_VIEWBOX / 2) * scale,
    centerY - (STAR_VIEWBOX / 2) * scale,
  );
  context.fill(new Path2D(BRAND_STAR_PATH));

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const maxDistance = Math.min(width, height) / 2;

  return (x, y) => {
    const alphaIndex = (Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3;
    const coverage = (pixels[alphaIndex] ?? 0) / 255;
    const distance = Math.min(1, Math.hypot(x - centerX, y - centerY) / maxDistance);
    const noise = hashNoise(x, y);
    // Sparse "dust" around the star gives the dithered, printed look.
    if (coverage === 0) return noise > 0.965 ? 0.35 * (1 - distance) : 0;
    const falloff = 1 - 0.5 * distance;
    return coverage * falloff * (0.7 + 0.3 * noise);
  };
}

/**
 * The ✶ brand mark drawn as a dot-matrix halftone on a canvas. It turns slowly and
 * its dots scatter away from the cursor, then spring back. Static with reduced motion,
 * and paused while off screen.
 */
export function HalftoneStar({ className = "" }: HalftoneStarProps): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let dots: HalftoneDot[] = [];
    let width = 0;
    let height = 0;
    let angle = 0;
    let pointer: Point | null = null;
    let frameId = 0;
    let isVisible = true;
    const color = getComputedStyle(canvas).color;

    const build = (): void => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (Math.min(width, height) < MIN_SIZE) {
        dots = [];
        return;
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      dots = createHalftoneDots(width, height, SPACING, sampleStar(width, height));
    };

    const draw = (): void => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      for (const dot of dots) {
        context.fillRect(dot.x - dot.size / 2, dot.y - dot.size / 2, dot.size, dot.size);
      }
    };

    const frame = (): void => {
      angle += ROTATION_PER_FRAME;
      const center = { x: width / 2, y: height / 2 };
      for (const dot of dots) {
        stepDot(dot, rotateAround({ x: dot.homeX, y: dot.homeY }, center, angle), pointer, PHYSICS);
      }
      draw();
      frameId = isVisible ? requestAnimationFrame(frame) : 0;
    };

    const start = (): void => {
      if (!frameId && isVisible && !prefersReducedMotion) {
        frameId = requestAnimationFrame(frame);
      }
    };

    const handlePointerMove = (event: PointerEvent): void => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const handlePointerLeave = (): void => {
      pointer = null;
    };

    build();
    draw();

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw();
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      start();
    });
    visibilityObserver.observe(canvas);

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", handlePointerLeave);
      start();
    }

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return <canvas ref={canvasRef} aria-hidden className={`text-accent ${className}`} />;
}
