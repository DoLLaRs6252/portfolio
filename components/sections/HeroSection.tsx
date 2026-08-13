"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { CharacterTextReveal } from "@/components/animation/CharacterTextReveal";
import { useIntroReady } from "@/hooks/useIntroReady";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { sectionNav, site } from "@/lib/site";

function BrandMark({
  className,
}: {
  className?: string;
}): React.ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
    >
      <path d="M16 2.5 18.4 11.2 27.5 9.2 20.8 15.2 27.5 21.2 18.4 19.2 16 27.9 13.6 19.2 4.5 21.2 11.2 15.2 4.5 9.2 13.6 11.2Z" />
    </svg>
  );
}

export function HeroSection(): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const blackBoxRef = useRef<HTMLDivElement>(null);
  const introReady = useIntroReady();
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const blackBox = blackBoxRef.current;

      if (!sectionRef.current || !blackBox) {
        return;
      }

      const chrome = gsap.utils.toArray<HTMLElement>(
        "[data-hero-chrome]",
        sectionRef.current,
      );

      if (prefersReducedMotion) {
        gsap.set(blackBox, { yPercent: 0 });
        gsap.set(chrome, { opacity: 1, y: 0 });
        gsap.set(".reveal-char", { yPercent: 0, opacity: 1 });
        return;
      }

      if (!introReady) {
        gsap.set(blackBox, { yPercent: 100 });
        return;
      }

      const timeline = gsap.timeline();

      timeline.fromTo(
        blackBox,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.95,
          ease: "power4.inOut",
        },
      );

      timeline.fromTo(
        chrome,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: "power3.out",
        },
      );

      timeline.to(
        ".reveal-char",
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.028,
          ease: "power4.out",
        },
        "<0.08",
      );
    },
    {
      scope: sectionRef,
      dependencies: [introReady, prefersReducedMotion],
    },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-primary"
    >
      <div className="relative z-10 flex h-1/2 flex-col px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
        <div className="flex items-start justify-between gap-6">
          <a
            data-hero-chrome
            href="#about"
            aria-label="Go to about"
            className="inline-flex text-foreground opacity-0 transition-opacity hover:opacity-70"
          >
            <BrandMark className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>

          <nav
            data-hero-chrome
            className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary opacity-0 sm:gap-x-7"
          >
            {sectionNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 grid max-w-6xl gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-20">
          <h1
            data-hero-chrome
            className="max-w-md text-3xl font-semibold leading-[1.1] tracking-tight text-foreground opacity-0 sm:text-4xl lg:text-[2.75rem]"
          >
            {site.headline}
          </h1>

          <p
            data-hero-chrome
            className="max-w-md text-sm leading-relaxed text-text-secondary opacity-0 sm:text-base lg:ml-auto lg:text-right"
          >
            {site.heroLead}
          </p>
        </div>

        <div className="mt-auto pb-4 sm:pb-5">
          <CharacterTextReveal
            text={site.firstName}
            className="hero-display items-start text-foreground"
            play={false}
          />
        </div>
      </div>

      <div
        ref={blackBoxRef}
        className="relative z-10 flex h-1/2 flex-col bg-secondary px-5 pt-4 will-change-transform sm:px-8 sm:pt-5 lg:px-12"
      >
        <CharacterTextReveal
          text={site.lastName}
          className="hero-display hero-display-last items-start text-text-light"
          play={false}
        />

        <div
          data-hero-chrome
          aria-hidden
          className="pointer-events-none mt-auto flex justify-center pb-8 opacity-0 sm:pb-10"
        >
          <BrandMark className="h-7 w-7 text-text-light sm:h-8 sm:w-8" />
        </div>
      </div>
    </section>
  );
}
