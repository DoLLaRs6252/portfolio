import { FadeReveal } from "@/components/animation/FadeReveal";
import { TextScrollReveal } from "@/components/animation/TextScrollReveal";

import { site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  return (
    <FadeReveal className="relative z-10 flex min-h-screen items-center">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-300">
          {site.heroEyebrow}
        </p>

        <TextScrollReveal
          text={site.name}
          className="mt-4 text-6xl font-semibold tracking-tight wrap-break-word sm:text-8xl"
        />

        <p className="mt-6 max-w-xl text-2xl leading-relaxed text-zinc-300">
          {site.headline}
        </p>
      </div>
    </FadeReveal>
  );
}
