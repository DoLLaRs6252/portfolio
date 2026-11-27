"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import {
  appendSectionHeaderMotion,
  getSectionHeaderMotionTargets,
  revealSectionHeaderImmediately,
  setSectionHeaderMotionInitialState,
} from "@/components/animation/sectionHeaderMotion";
import { WordReveal } from "@/components/animation/WordReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type SectionHeaderRevealProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
};

export function SectionHeaderReveal({
  eyebrow,
  title,
  lead,
  className = "",
}: SectionHeaderRevealProps): React.ReactElement {
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) {
        return;
      }

      const targets = getSectionHeaderMotionTargets(header);

      if (prefersReducedMotion) {
        revealSectionHeaderImmediately(targets);
        return;
      }

      setSectionHeaderMotionInitialState(targets);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: header,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      appendSectionHeaderMotion(timeline, targets);
    },
    {
      scope: headerRef,
      dependencies: [prefersReducedMotion, eyebrow, title, lead],
      revertOnUpdate: true,
    },
  );

  return (
    <header ref={headerRef} className={className}>
      {eyebrow ? (
        <p data-section-eyebrow className="section-eyebrow">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`section-title text-ink ${eyebrow ? "mt-4" : ""}`}
      >
        <WordReveal text={title} />
      </h2>
      {lead ? (
        <p
          data-section-lead
          className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}
