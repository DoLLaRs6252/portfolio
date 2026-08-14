"use client";

import { useEffect, useRef } from "react";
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
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const creamRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const introReady = useIntroReady();
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const stage = stageRef.current;
      const cream = creamRef.current;
      const content = contentRef.current;
      const section = sectionRef.current;

      if (!overlay || !stage || !cream || !content || !section) {
        return;
      }

      const chrome = gsap.utils.toArray<HTMLElement>(
        "[data-hero-chrome]",
        section,
      );
      const chars = gsap.utils.toArray<HTMLElement>(".reveal-char", section);

      if (prefersReducedMotion) {
        gsap.set(overlay, { autoAlpha: 0 });
        gsap.set(content, { autoAlpha: 1 });
        gsap.set(chrome, { opacity: 1, y: 0 });
        gsap.set(chars, { yPercent: 0 });
        return;
      }

      gsap.set(content, { autoAlpha: 0 });
      gsap.set(chrome, { opacity: 0, y: 18 });
      gsap.set(chars, { yPercent: 115 });

      gsap.set(stage, {
        autoAlpha: 1,
        scaleX: 0.78,
        scaleY: 0,
        transformOrigin: "50% 92%",
      });

      gsap.set(cream, {
        autoAlpha: 1,
        scaleY: 0,
        transformOrigin: "50% 100%",
      });

      const timeline = gsap.timeline({ paused: true });

      timeline.to(
        stage,
        {
          scaleX: 1,
          scaleY: 1,
          duration: 1.15,
          ease: "power4.inOut",
        },
        0,
      );

      timeline.to(
        cream,
        {
          scaleY: 1,
          duration: 1.05,
          ease: "power4.inOut",
        },
        0.35,
      );

      timeline.set(content, { autoAlpha: 1 });
      timeline.set(overlay, { autoAlpha: 0 });

      timeline.to(chrome, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.05,
        ease: "power3.out",
      });

      timeline.to(
        chars,
        {
          yPercent: 0,
          duration: 1,
          stagger: 0.02,
          ease: "power4.out",
        },
        "<0.05",
      );

      timelineRef.current = timeline;

      return () => {
        timelineRef.current = null;
      };
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    if (!introReady || prefersReducedMotion) {
      return;
    }

    timelineRef.current?.play();
  }, [introReady, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative h-dvh w-full overflow-hidden bg-primary"
    >
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        <div
          ref={stageRef}
          className="absolute inset-0 origin-[50%_92%] scale-x-[0.78] scale-y-0 overflow-hidden bg-secondary will-change-transform"
        >
          <div
            ref={creamRef}
            className="absolute inset-x-0 top-0 h-1/2 origin-bottom scale-y-0 bg-primary will-change-transform"
          />
        </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col opacity-0"
      >
        <div className="flex h-1/2 flex-col px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
          <div className="flex items-start justify-between gap-6">
            <a
              data-hero-chrome
              href="#about"
              aria-label="Go to about"
              className="inline-flex text-foreground transition-opacity hover:opacity-70"
            >
              <BrandMark className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>

            <nav
              data-hero-chrome
              className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary sm:gap-x-7"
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
              className="max-w-md text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              {site.headline}
            </h1>

            <p
              data-hero-chrome
              className="max-w-md text-sm leading-relaxed text-text-secondary sm:text-base lg:ml-auto lg:text-right"
            >
              {site.heroLead}
            </p>
          </div>

          <div className="mt-auto pb-4 sm:pb-5">
            <CharacterTextReveal
              text={site.firstName}
              className="hero-display items-start text-foreground"
            />
          </div>
        </div>

        <div className="flex h-1/2 flex-col bg-secondary px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12">
          <CharacterTextReveal
            text={site.lastName}
            className="hero-display hero-display-last items-start text-text-light"
          />

          <div
            data-hero-chrome
            aria-hidden
            className="pointer-events-none mt-auto flex justify-center pb-8 sm:pb-10"
          >
            <BrandMark className="h-7 w-7 text-text-light sm:h-8 sm:w-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
