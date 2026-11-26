import { useEffect } from "react";

import { getInPageTargetId } from "@/lib/inPageAnchor";

function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * Handles same-page "#section" links without touching the URL. The browser's own
 * jump is cancelled, so the address bar never keeps a stale #hash and nothing fights
 * the smooth scroll; focus moves to the section so keyboard users continue from there.
 * Pass `smoothScrollHandlesScroll` when Lenis (with `anchors`) is doing the scrolling;
 * otherwise the section is scrolled into view here.
 */
export function useInPageAnchors(smoothScrollHandlesScroll: boolean): void {
  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || !isPlainLeftClick(event)) return;

      const link =
        event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const id = getInPageTargetId(link.href, window.location.href);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      event.preventDefault();
      if (!smoothScrollHandlesScroll) {
        target.scrollIntoView({ block: "start" });
      }
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.setAttribute("data-anchor-target", "");
      }
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [smoothScrollHandlesScroll]);
}
