import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { CharacterTextReveal } from "@/components/animation/CharacterTextReveal";

import { site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 w-full">
        <FadeInOnScroll delay={0}>
          <p className="text-sm font-medium uppercase tracking-widest text-text-light">
            {site.heroEyebrow}
          </p>
        </FadeInOnScroll>

        <CharacterTextReveal
          text={site.firstName}
          className="mt-4 text-6xl font-semibold tracking-tight wrap-break-word sm:text-8xl"
          delay={0.2}
        />
        <div className="bg-secondary">
          <CharacterTextReveal
            text={site.firstName}
            className="mt-4 text-6xl text-text-light font-semibold tracking-tight sm:text-8xl"
            delay={0.2}
          />
        </div>
        <FadeInOnScroll delay={0.8}>
          <p className="mt-6 max-w-xl text-2xl leading-relaxed text-text-light">
            {site.headline}
          </p>
        </FadeInOnScroll>
      </div>
    </div>
  );
}
