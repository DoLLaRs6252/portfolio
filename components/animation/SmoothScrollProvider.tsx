"use client";

import Lenis from "lenis";
import { useEffect, useLayoutEffect, useRef } from "react";

import { useInPageAnchors } from "@/hooks/useInPageAnchors";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getInPageTargetId, isPlainLeftClick } from "@/lib/inPageAnchor";
import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { useLoading } from "@/lib/LoadingContext";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const { isLoading } = useLoading();
  const isLoaderBlocking = SITE_LOADER_ENABLED && isLoading;
  const lenisRef = useRef<Lenis | null>(null);
  const isLoaderBlockingRef = useRef(isLoaderBlocking);
  useInPageAnchors(!prefersReducedMotion);

  // Keep the ref in sync before the Lenis mount effect (and any Strict Mode
  // remount) so a discarded concurrent render cannot leave a stale value.
  useLayoutEffect(() => {
    isLoaderBlockingRef.current = isLoaderBlocking;
  }, [isLoaderBlocking]);

  // Always start at the top: the hero intro replays on every load, and Chrome's
  // restoration can land mid-page when the hero's height differs between loads.
  // Section links never write a #hash, so clear one that arrived with the URL to
  // keep the address bar matching a page that starts at the top.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    // Lenis's built-in `anchors` handler ignores modifier/aux clicks and still
    // scrollTo's. Register first so we can stopImmediatePropagation before Lenis.
    const ignoreModifiedAnchorScroll = (event: MouseEvent): void => {
      if (isPlainLeftClick(event)) {
        return;
      }

      const link =
        event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      if (!getInPageTargetId(link.href, window.location.href)) {
        return;
      }

      event.stopImmediatePropagation();
    };

    window.addEventListener("click", ignoreModifiedAnchorScroll);

    // `anchors` respects each target's scroll-margin-top (clears the sticky header).
    const lenis = new Lenis({
      duration: 1.8,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    // Sync immediately so Strict Mode remounts stay stopped while the loader is up.
    if (isLoaderBlockingRef.current) {
      lenis.stop();
    }

    let animationFrameId = 0;

    const runSmoothScrollFrame = (time: number): void => {
      lenis.raf(time);

      animationFrameId = requestAnimationFrame(runSmoothScrollFrame);
    };

    animationFrameId = requestAnimationFrame(runSmoothScrollFrame);

    return () => {
      window.removeEventListener("click", ignoreModifiedAnchorScroll);
      cancelAnimationFrame(animationFrameId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) {
      return;
    }

    if (isLoaderBlocking) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isLoaderBlocking, prefersReducedMotion]);

  return <>{children}</>;
}
