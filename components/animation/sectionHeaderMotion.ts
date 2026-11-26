import { gsap } from "@/lib/gsap";

type SectionHeaderMotionTargets = {
  eyebrow: Element | null;
  words: HTMLElement[];
  lead: Element | null;
};

export function getSectionHeaderMotionTargets(
  root: HTMLElement,
): SectionHeaderMotionTargets {
  return {
    eyebrow: root.querySelector("[data-section-eyebrow]"),
    words: Array.from(root.querySelectorAll<HTMLElement>("[data-reveal-word]")),
    lead: root.querySelector("[data-section-lead]"),
  };
}

export function setSectionHeaderMotionInitialState(
  targets: SectionHeaderMotionTargets,
): void {
  if (targets.eyebrow) {
    gsap.set(targets.eyebrow, { opacity: 0, y: 12 });
  }

  if (targets.words.length > 0) {
    gsap.set(targets.words, { opacity: 0, y: 16 });
  }

  if (targets.lead) {
    gsap.set(targets.lead, { opacity: 0, y: 12 });
  }
}

export function appendSectionHeaderMotion(
  timeline: gsap.core.Timeline,
  targets: SectionHeaderMotionTargets,
  position?: string | number,
): gsap.core.Timeline {
  let cursor = position ?? 0;

  if (targets.eyebrow) {
    timeline.to(
      targets.eyebrow,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      },
      cursor,
    );
    cursor = "-=0.3";
  }

  if (targets.words.length > 0) {
    timeline.to(
      targets.words,
      {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.55,
        ease: "power3.out",
      },
      cursor,
    );
    cursor = "-=0.2";
  }

  if (targets.lead) {
    timeline.to(
      targets.lead,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      },
      cursor,
    );
  }

  return timeline;
}

export function revealSectionHeaderImmediately(
  targets: SectionHeaderMotionTargets,
): void {
  const elements = [
    targets.eyebrow,
    ...targets.words,
    targets.lead,
  ].filter(Boolean);

  gsap.set(elements, { opacity: 1, y: 0 });
}
