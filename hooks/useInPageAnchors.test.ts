import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useInPageAnchors } from "@/hooks/useInPageAnchors";

function clickLink(init: MouseEventInit = {}): MouseEvent {
  const event = new MouseEvent("click", {
    bubbles: true,
    cancelable: true,
    button: 0,
    ...init,
  });
  document.querySelector("a")?.dispatchEvent(event);
  return event;
}

describe("useInPageAnchors", () => {
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    document.body.innerHTML = '<a href="#work">Work</a><section id="work"></section>';
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    // No vitest globals here, so Testing Library cannot auto-unmount between tests.
    cleanup();
    document.body.innerHTML = "";
    scrollIntoView.mockReset();
  });

  it("scrolls to the section and focuses it without writing a #hash", () => {
    // Arrange
    renderHook(() => useInPageAnchors(false));

    // Act
    const event = clickLink();

    // Assert
    expect(event.defaultPrevented).toBe(true);
    expect(window.location.hash).toBe("");
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(document.activeElement?.id).toBe("work");
  });

  it("leaves the scrolling to smooth scroll but still keeps the URL clean", () => {
    // Arrange
    renderHook(() => useInPageAnchors(true));

    // Act
    const event = clickLink();

    // Assert
    expect(event.defaultPrevented).toBe(true);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("lets modified clicks (open in new tab) behave natively", () => {
    // Arrange
    renderHook(() => useInPageAnchors(false));

    // Act
    const event = clickLink({ metaKey: true });

    // Assert
    expect(event.defaultPrevented).toBe(false);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
