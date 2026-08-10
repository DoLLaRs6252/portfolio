"use client";

import { useEffect, useRef, useState } from "react";

import { gsap } from "@/lib/gsap";
import { useLoading } from "@/lib/LoadingContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MIN_LOADER_MS = 1200;
const FAILSAFE_MS = 4000;

export function LoadingScreen(): React.ReactElement | null {
  const { assetsReady, isLoading, progress, setProgress, finishLoading } =
    useLoading();
  const prefersReducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const progressProxyRef = useRef({ value: 0 });
  const hasExitedRef = useRef(false);
  const [minTimeReached, setMinTimeReached] = useState(false);

  useEffect(() => {
    const minTimer = window.setTimeout(() => {
      setMinTimeReached(true);
    }, MIN_LOADER_MS);

    const failsafeTimer = window.setTimeout(() => {
      if (!hasExitedRef.current) {
        hasExitedRef.current = true;
        finishLoading();
      }
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, [finishLoading]);

  useEffect(() => {
    if (!isLoading) {
      return;
    }

    if (prefersReducedMotion) {
      setProgress(100);
      if (!hasExitedRef.current) {
        hasExitedRef.current = true;
        finishLoading();
      }
      return;
    }

    const target = assetsReady ? 100 : 84;
    const duration = assetsReady ? 0.8 : 1.1;

    const tween = gsap.to(progressProxyRef.current, {
      value: target,
      duration,
      ease: assetsReady ? "power2.inOut" : "power1.out",
      overwrite: true,
      onUpdate: () => {
        setProgress(Math.round(progressProxyRef.current.value));
      },
    });

    return () => {
      tween.kill();
    };
  }, [assetsReady, finishLoading, isLoading, prefersReducedMotion, setProgress]);

  useEffect(() => {
    if (
      !isLoading ||
      !assetsReady ||
      progress < 100 ||
      !minTimeReached ||
      prefersReducedMotion ||
      hasExitedRef.current ||
      !overlayRef.current
    ) {
      return;
    }

    hasExitedRef.current = true;
    let completed = false;

    const complete = (): void => {
      if (completed) {
        return;
      }
      completed = true;
      finishLoading();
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
        overlayRef.current,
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
  }, [
    assetsReady,
    finishLoading,
    isLoading,
    minTimeReached,
    prefersReducedMotion,
    progress,
  ]);

  if (!isLoading) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary will-change-transform"
      aria-busy="true"
      aria-live="polite"
    >
      <p
        ref={counterRef}
        className="font-semibold tabular-nums tracking-tight text-foreground will-change-transform"
        style={{
          fontSize: "clamp(5rem, 18vw, 12rem)",
          lineHeight: 0.85,
        }}
      >
        {progress}
      </p>
    </div>
  );
}
