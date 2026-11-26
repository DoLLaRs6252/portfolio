"use client";

import { Fragment, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { getWaveInfluence } from "@/lib/wave";

type CursorWaveTextProps = {
  text: string;
};

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** Lift of the letter right under the cursor, as a share of its height. */
const MAX_LIFT_PERCENT = 16;
const MAX_TILT_DEGREES = 6;

/**
 * Big display text whose letters rise in a wave around a mouse cursor moving over the
 * enclosing element, and settle when it leaves. Screen readers get the plain text.
 */
export function CursorWaveText({ text }: CursorWaveTextProps): React.ReactElement {
  const rootRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion || !window.matchMedia(FINE_POINTER).matches) return;

      const area = root.parentElement ?? root;
      const letters = gsap.utils.toArray<HTMLElement>("[data-wave-char]", root);
      const lift = letters.map((letter) =>
        gsap.quickTo(letter, "yPercent", { duration: 0.45, ease: "power3.out" }),
      );
      const tilt = letters.map((letter) =>
        gsap.quickTo(letter, "rotation", { duration: 0.45, ease: "power3.out" }),
      );

      const handleMove = (event: PointerEvent): void => {
        if (event.pointerType !== "mouse") return;
        letters.forEach((letter, index) => {
          const rect = letter.getBoundingClientRect();
          const distance = (event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
          const influence = getWaveInfluence(distance);
          lift[index](-MAX_LIFT_PERCENT * influence);
          tilt[index](-Math.sign(distance) * MAX_TILT_DEGREES * influence * Math.min(1, Math.abs(distance)));
        });
      };
      const handleLeave = (): void => {
        lift.forEach((settle) => settle(0));
        tilt.forEach((settle) => settle(0));
      };

      area.addEventListener("pointermove", handleMove);
      area.addEventListener("pointerleave", handleLeave);
      return () => {
        area.removeEventListener("pointermove", handleMove);
        area.removeEventListener("pointerleave", handleLeave);
      };
    },
    { scope: rootRef, dependencies: [prefersReducedMotion, text] },
  );

  const words = text.split(" ");

  return (
    <span ref={rootRef}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
            {wordIndex > 0 ? " " : null}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((character, charIndex) => (
                <span key={`${character}-${charIndex}`} data-wave-char className="inline-block">
                  {character}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
