import { useGSAP } from "@gsap/react";
import { act } from "@testing-library/react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { gsap } from "@/lib/gsap";

// GSAP's ScrollTrigger reads matchMedia at import time, so it must exist before the imports run.
const motionPreference = vi.hoisted(() => {
  const state = { reduced: false };
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      media: query,
      get matches() {
        return query.includes("prefers-reduced-motion") && state.reduced;
      },
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }),
  });
  return state;
});

describe("FadeInOnScroll", () => {
  let root: Root | undefined;

  beforeAll(() => {
    // Vitest loads @gsap/react as CommonJS with its own gsap copy; point it at the app's
    // instance (as the Next bundler effectively does) so its context records our tweens.
    gsap.registerPlugin(useGSAP);
  });

  afterEach(() => {
    act(() => root?.unmount());
    root = undefined;
    document.body.innerHTML = "";
    motionPreference.reduced = false;
  });

  it("leaves content visible after hydration when the user prefers reduced motion", async () => {
    // Arrange: server HTML is rendered without knowing the preference.
    const tree = (
      <FadeInOnScroll>
        <p>Hello</p>
      </FadeInOnScroll>
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(tree);
    document.body.appendChild(container);
    motionPreference.reduced = true;

    // Act
    await act(async () => {
      root = hydrateRoot(container, tree);
    });

    // Assert
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.style.opacity).not.toBe("0");
    expect(wrapper.style.transform).toBe("");
  });
});
