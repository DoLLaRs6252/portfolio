import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useActiveSection } from "@/hooks/useActiveSection";

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

const SECTION_IDS = ["about", "experience", "work"] as const;

let notifyObserver: ObserverCallback = () => undefined;

function reportVisibility(id: string, isIntersecting: boolean): void {
  const target = document.getElementById(id);
  act(() => notifyObserver([{ target: target ?? undefined, isIntersecting }]));
}

describe("useActiveSection", () => {
  beforeEach(() => {
    SECTION_IDS.forEach((id) => {
      const section = document.createElement("section");
      section.id = id;
      document.body.append(section);
    });

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: ObserverCallback) {
          notifyObserver = callback;
        }
        observe(): void {}
        disconnect(): void {}
      },
    );
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("returns null until a section enters the viewport band", () => {
    // Arrange / Act
    const { result } = renderHook(() => useActiveSection(SECTION_IDS));

    // Assert
    expect(result.current).toBeNull();
  });

  it("follows the section currently in view", () => {
    // Arrange
    const { result } = renderHook(() => useActiveSection(SECTION_IDS));

    // Act
    reportVisibility("experience", true);
    const firstActive = result.current;
    reportVisibility("experience", false);
    reportVisibility("work", true);

    // Assert
    expect(firstActive).toBe("experience");
    expect(result.current).toBe("work");
  });

  it("prefers the earlier section when two overlap the band", () => {
    // Arrange
    const { result } = renderHook(() => useActiveSection(SECTION_IDS));

    // Act
    reportVisibility("work", true);
    reportVisibility("about", true);

    // Assert
    expect(result.current).toBe("about");
  });
});
