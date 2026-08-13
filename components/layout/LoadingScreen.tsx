"use client";

import { useEffect, useRef } from "react";

import {
  getLoaderProgressTween,
  useLoadingScreen,
} from "@/hooks/useLoadingScreen";
import { gsap } from "@/lib/gsap";

export function LoadingScreen(): React.ReactElement | null {
  const {
    isLoading,
    assetsReady,
    prefersReducedMotion,
    progress,
    setProgress,
    canPlayExit,
    beginExit,
    finishOnce,
  } = useLoadingScreen();
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const progressProxyRef = useRef({ value: 0 });

  useEffect(() => {
    if (!isLoading || prefersReducedMotion) {
      return;
    }

    gsap.set(counterRef.current, { scale: 0.16, transformOrigin: "50% 50%" });

    const tween = getLoaderProgressTween(assetsReady);

    const animation = gsap.to(progressProxyRef.current, {
      value: tween.value,
      duration: tween.duration,
      ease: tween.ease,
      overwrite: true,
      onUpdate: () => {
        const value = progressProxyRef.current.value;
        setProgress(Math.round(value));
        gsap.set(counterRef.current, {
          scale: gsap.utils.mapRange(0, 100, 0.16, 1, value),
        });
      },
    });

    return () => {
      animation.kill();
    };
  }, [assetsReady, isLoading, prefersReducedMotion, setProgress]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const counter = counterRef.current;

    if (!canPlayExit || !overlay || !beginExit()) {
      return;
    }

    let completed = false;

    const complete = (): void => {
      if (completed) {
        return;
      }

      completed = true;
      finishOnce();
    };

    const timeline = gsap.timeline({
      onComplete: complete,
    });

    timeline.to(counter, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
    });
    timeline.to(
      overlay,
      {
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
      },
      "-=0.1",
    );

    return () => {
      if (!completed) {
        timeline.kill();
        complete();
      }
    };
  }, [beginExit, canPlayExit, finishOnce]);

  if (!isLoading) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="progressbar"
      aria-label="Loading"
      aria-busy="true"
      aria-live="polite"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary"
    >
      <p
        ref={counterRef}
        className="text-[clamp(5rem,18vw,12rem)] font-semibold leading-[0.85] tabular-nums tracking-tight text-foreground will-change-transform"
      >
        {progress}
      </p>
    </div>
  );
}
