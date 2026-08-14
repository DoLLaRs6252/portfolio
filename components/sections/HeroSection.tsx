"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { SplitText } from "@/components/animation/SplitText";
import { BrandMark } from "@/components/ui/BrandMark";
import { useIntroReady } from "@/hooks/useIntroReady";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { sectionNav, site } from "@/lib/site";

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
      gsap.set(chars, { yPercent: 120 });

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
          duration: 0.8,
          ease: "power4.inOut",
        },
        0.35,
      );

      timeline.addLabel("layoutDone", ">");

      const revealStart = "layoutDone-=0.1";

      timeline.set(content, { autoAlpha: 1 }, revealStart);
      timeline.set(overlay, { autoAlpha: 0 }, revealStart);

      timeline.fromTo(
        chars,
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 0.55,
          stagger: 0.012,
          ease: "power3.out",
        },
        revealStart,
      );

      timeline.to(
        chrome,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.04,
          ease: "power3.out",
        },
        revealStart,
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
        <div className="relative flex h-1/2 flex-col overflow-hidden px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
          <div className="min-h-0 flex-1 pb-[clamp(4.5rem,14vw,12rem)]">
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

          <div className="mt-6 grid max-w-6xl gap-6 sm:mt-8 lg:grid-cols-2 lg:gap-20">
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
          </div>

          <div className="absolute inset-x-5 bottom-8 sm:inset-x-8 sm:bottom-10 lg:inset-x-12 lg:bottom-12">
            <SplitText
              text={site.firstName}
              className="hero-display items-start text-foreground"
            />
          </div>
        </div>

        <div className="flex h-1/2 flex-col bg-secondary px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12">
          <SplitText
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
