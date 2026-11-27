"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { HalftoneStar } from "@/components/animation/HalftoneStar";
import { RotatingWords } from "@/components/animation/RotatingWords";
import { ScrollParallaxX } from "@/components/animation/ScrollParallaxX";
import { SplitText } from "@/components/animation/SplitText";
import { BrandMark } from "@/components/ui/BrandMark";
import { LocalClock } from "@/components/ui/LocalClock";
import { TerminalButton } from "@/components/ui/TerminalButton";
import { useIntroReady } from "@/hooks/useIntroReady";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { availability, sectionNav, site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const creamRef = useRef<HTMLDivElement>(null);
  const topHalfRef = useRef<HTMLDivElement>(null);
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
      const topHalf = topHalfRef.current;

      if (!overlay || !stage || !cream || !content || !section || !topHalf) {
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

      // The cream half can grow past 50% on short screens; match the real split.
      gsap.set(cream, {
        height: topHalf.offsetHeight,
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
      className="relative min-h-svh w-full overflow-hidden bg-cream"
    >
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        <div
          ref={stageRef}
          className="absolute inset-0 origin-[50%_92%] scale-x-[0.78] scale-y-0 overflow-hidden bg-espresso will-change-transform"
        >
          <div
            ref={creamRef}
            className="absolute inset-x-0 top-0 h-1/2 origin-bottom scale-y-0 bg-cream will-change-transform"
          />
        </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex min-h-svh flex-col opacity-0"
      >
        {/*
          Text, star and first name flow top-to-bottom, so they can never overlap:
          on short screens the cream half grows past 50% instead.
        */}
        <div
          ref={topHalfRef}
          className="relative flex min-h-[50svh] shrink-0 flex-col overflow-hidden px-5 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 lg:px-12 lg:pb-12"
        >
          <HalftoneStar className="pointer-events-none absolute top-1/2 right-[7vw] hidden size-[min(34svh,28vw)] -translate-y-[42%] sm:block" />

          <div className="relative">
            <div className="flex items-center justify-between gap-6">
              <div data-hero-chrome className="flex items-center gap-4">
                <a
                  href="#about"
                  aria-label="Go to about"
                  className="inline-flex text-ink transition-colors hover:text-accent"
                >
                  <BrandMark className="h-5 w-5 sm:h-6 sm:w-6" />
                </a>
                <LocalClock className="text-ink-muted" />
              </div>

              <div
                data-hero-chrome
                className="flex items-center gap-4 lg:gap-7"
              >
                <nav
                  aria-label="Sections"
                  className="label-mono flex flex-wrap justify-end gap-x-4 gap-y-2 text-ink-muted lg:gap-x-7"
                >
                  {sectionNav.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`transition-colors hover:text-accent ${item.href === "#contact" ? "" : "hidden md:inline"}`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <TerminalButton />
              </div>
            </div>

            <h1
              data-hero-chrome
              className="mt-6 max-w-md text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:mt-8 sm:text-4xl lg:text-[2.75rem]"
            >
              <span className="sr-only">{site.name}, </span>
              {site.headline}
            </h1>
            <p
              data-hero-chrome
              className="mt-3 text-base text-ink-muted sm:text-lg"
            >
              {site.heroRotating.prefix}{" "}
              <RotatingWords
                words={site.heroRotating.words}
                className="font-medium text-accent"
              />
              <span className="sr-only">
                {site.heroRotating.words.join(", ")}
              </span>
            </p>
          </div>

          {/* Phones: the star takes whatever room is left between the text and the name. */}
          <div aria-hidden className="relative min-h-0 flex-1 sm:hidden">
            <HalftoneStar className="pointer-events-none absolute top-1/2 right-0 aspect-square h-[calc(100%-1.5rem)] max-h-36 -translate-y-1/2" />
          </div>

          <div aria-hidden className="mt-auto pt-3 sm:pt-5">
            <ScrollParallaxX distance="-12vw">
              <SplitText
                text={site.firstName}
                className="hero-display items-start text-ink"
              />
            </ScrollParallaxX>
          </div>
        </div>

        <div
          data-tone="dark"
          className="glow-surface flex flex-1 flex-col bg-surface px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12"
        >
          <div aria-hidden>
            <ScrollParallaxX distance="10vw">
              <SplitText
                text={site.lastName}
                className="hero-display hero-display-last items-start text-ink"
              />
            </ScrollParallaxX>
          </div>

          <div
            data-hero-chrome
            className="mt-auto flex items-end justify-between gap-8 pt-6 pb-8 sm:pb-10"
          >
            <div className="max-w-md">
              {availability ? (
                <p className="label-mono mb-4 inline-flex items-center gap-2 text-accent">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  {availability}
                </p>
              ) : null}
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {site.heroLead}
              </p>
            </div>
            <a
              href="#about"
              aria-label="Scroll to about"
              className="label-mono hidden shrink-0 items-center gap-3 text-ink-muted transition-colors hover:text-accent sm:inline-flex"
            >
              Scroll
              <BrandMark className="h-6 w-6 text-ink" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
