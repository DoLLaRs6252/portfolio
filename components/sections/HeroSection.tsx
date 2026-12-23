"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { HalftoneStar } from "@/components/animation/HalftoneStar";
import { RotatingWords } from "@/components/animation/RotatingWords";
import { ScrollParallaxX } from "@/components/animation/ScrollParallaxX";
import { SplitText } from "@/components/animation/SplitText";
import { BrandMark } from "@/components/ui/BrandMark";
import { LocalClock } from "@/components/ui/LocalClock";
import { TerminalButton } from "@/components/ui/TerminalButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { availability, resume, sectionNav, site } from "@/lib/site";

const HERO_CTA =
  "label-mono inline-flex items-center gap-2 border px-4 py-2 transition-colors";

export function HeroSection(): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const chrome = gsap.utils.toArray<HTMLElement>(
        "[data-hero-chrome]",
        section,
      );
      const chars = gsap.utils.toArray<HTMLElement>(".reveal-char", section);

      if (prefersReducedMotion) {
        gsap.set(chrome, { opacity: 1, y: 0 });
        gsap.set(chars, { yPercent: 0 });
        return;
      }

      const timeline = gsap.timeline();

      timeline.fromTo(
        chars,
        { yPercent: 80 },
        {
          yPercent: 0,
          duration: 0.22,
          stagger: 0.004,
          ease: "power3.out",
        },
        0,
      );

      timeline.fromTo(
        chrome,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          stagger: 0.012,
          ease: "power3.out",
        },
        0,
      );
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-svh w-full overflow-hidden bg-cream"
    >
      <div className="relative z-10 flex min-h-svh flex-col">
        {/*
          Text, star and first name flow top-to-bottom, so they can never overlap:
          on short screens the cream half grows past 50% instead.
        */}
        <div className="relative flex min-h-[46svh] shrink-0 flex-col overflow-hidden px-5 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-8 lg:px-12 lg:pb-8">
          <HalftoneStar className="pointer-events-none absolute top-1/2 right-[7vw] hidden size-[min(30svh,24vw)] -translate-y-[42%] sm:block" />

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
            <HalftoneStar className="pointer-events-none absolute top-1/2 right-0 aspect-square h-[calc(100%-1.5rem)] max-h-28 -translate-y-1/2" />
          </div>

          <div aria-hidden className="mt-auto pt-3 sm:pt-4">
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
          className="glow-surface flex flex-1 flex-col bg-surface px-5 pt-3 sm:px-8 sm:pt-4 lg:px-12"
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
            className="mt-auto flex flex-col gap-5 pt-5 pb-7 sm:gap-6 sm:pb-8"
          >
            <ul className="grid grid-cols-3 gap-3 border-y border-dashed border-line py-4 sm:gap-8">
              {site.heroProof.map((item) => (
                <li key={item.label}>
                  <p className="text-xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="label-mono mt-1 text-ink">{item.label}</p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div className="max-w-xl">
                {availability ? (
                  <p className="label-mono mb-3 inline-flex items-center gap-2 text-accent">
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {availability}
                  </p>
                ) : null}
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {site.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={site.heroWorkCtaHref}
                  className={`${HERO_CTA} border-accent bg-accent text-surface hover:bg-transparent hover:text-accent`}
                >
                  {site.heroWorkCta}
                  <span aria-hidden>↓</span>
                </a>
                {resume ? (
                  <a
                    href={resume.href}
                    download
                    className={`${HERO_CTA} border-line text-ink hover:border-accent hover:text-accent`}
                  >
                    {resume.label}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
