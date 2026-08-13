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

    const tween = getLoaderProgressTween(assetsReady);

    const animation = gsap.to(progressProxyRef.current, {
      value: tween.value,
      duration: tween.duration,
      ease: tween.ease,
      overwrite: true,
      onUpdate: () => {
        setProgress(Math.round(progressProxyRef.current.value));
      },
    });

    return () => {
      animation.kill();
    };
  }, [assetsReady, isLoading, prefersReducedMotion, setProgress]);

  useEffect(() => {
    const overlay = overlayRef.current;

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
      defaults: { ease: "power4.inOut" },
      onComplete: complete,
    });

    timeline
      .to(counterRef.current, {
        y: -48,
        opacity: 0,
        duration: 0.45,
        ease: "power3.in",
      })
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.9,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary will-change-transform"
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
