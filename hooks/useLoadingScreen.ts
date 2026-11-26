"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useDocumentReady } from "@/hooks/useDocumentReady";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hasSeenIntro } from "@/lib/loading";
import { useLoading } from "@/lib/LoadingContext";

const MIN_LOADER_MS = 1200;
const FAILSAFE_MS = 4000;

export const HOLD_PROGRESS = 84;

type ExitPhase = "idle" | "exiting" | "done";

type ProgressTween = {
  value: number;
  duration: number;
  ease: string;
};

export function getLoaderProgressTween(assetsReady: boolean): ProgressTween {
  if (assetsReady) {
    return { value: 100, duration: 0.8, ease: "power2.inOut" };
  }

  return { value: HOLD_PROGRESS, duration: 1.1, ease: "power1.out" };
}

type LoadingScreenState = {
  isLoading: boolean;
  assetsReady: boolean;
  prefersReducedMotion: boolean;
  progress: number;
  setProgress: (value: number) => void;
  canPlayExit: boolean;
  beginExit: () => boolean;
  beginIntro: () => void;
  finishLoading: () => void;
  finishOnce: () => void;
};

export function useLoadingScreen(): LoadingScreenState {
  const { isLoading, beginIntro, finishLoading } = useLoading();
  const assetsReady = useDocumentReady();
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [minTimeReached, setMinTimeReached] = useState(false);
  const exitPhaseRef = useRef<ExitPhase>("idle");

  const beginExit = useCallback((): boolean => {
    if (exitPhaseRef.current !== "idle") {
      return false;
    }

    exitPhaseRef.current = "exiting";
    return true;
  }, []);

  const finishOnce = useCallback((): void => {
    if (exitPhaseRef.current === "done") {
      return;
    }

    exitPhaseRef.current = "done";
    beginIntro();
    finishLoading();
  }, [beginIntro, finishLoading]);

  useEffect(() => {
    const minTimer = window.setTimeout(() => {
      setMinTimeReached(true);
    }, MIN_LOADER_MS);

    const failsafeTimer = window.setTimeout(() => {
      if (beginExit()) {
        finishOnce();
      }
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, [beginExit, finishOnce]);

  // Skip the counter for reduced motion and for repeat visits in the same session.
  useEffect(() => {
    if (!isLoading || !(prefersReducedMotion || hasSeenIntro())) {
      return;
    }

    if (beginExit()) {
      finishOnce();
    }
  }, [beginExit, finishOnce, isLoading, prefersReducedMotion]);

  return {
    isLoading,
    assetsReady,
    prefersReducedMotion,
    progress,
    setProgress,
    canPlayExit:
      isLoading &&
      assetsReady &&
      progress >= 100 &&
      minTimeReached &&
      !prefersReducedMotion,
    beginExit,
    beginIntro,
    finishLoading,
    finishOnce,
  };
}
