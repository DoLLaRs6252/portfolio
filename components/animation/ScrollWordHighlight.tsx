"use client";

import { Fragment, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type ScrollWordHighlightProps = {
  text: string;
  className?: string;
};

const DIM_OPACITY = 0.18;

/**
 * Paragraph whose words light up one by one, scrubbed to scroll, as if being read.
 * Words stay real text in reading order; with reduced motion it renders fully lit.
 */
export function ScrollWordHighlight({
  text,
  className = "",
}: ScrollWordHighlightProps): React.ReactElement {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      const paragraph = paragraphRef.current;
      if (!paragraph || prefersReducedMotion) return;

      const targets = gsap.utils.toArray<HTMLElement>("[data-word]", paragraph);
      gsap.fromTo(
        targets,
        { opacity: DIM_OPACITY },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: paragraph,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        },
      );
    },
    { scope: paragraphRef, dependencies: [prefersReducedMotion, text], revertOnUpdate: true },
  );

  return (
    <p ref={paragraphRef} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span data-word>{word}</span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </p>
  );
}
