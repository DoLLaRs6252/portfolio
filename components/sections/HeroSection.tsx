import { FadeReveal } from "@/components/animation/FadeReveal";
import { TextReveal } from "@/components/animation/TextReveal";

import { site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  return (
    <FadeReveal className="relative z-10 flex min-h-screen items-center">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-300">
          {site.heroEyebrow}
        </p>

        <TextReveal
          text={site.name}
          className="mt-4 text-8xl font-semibold tracking-tight sm:text-5xl"
        />

        <p className="mt-6 max-w-xl text-2xl leading-relaxed text-zinc-300">
          {site.headline}
        </p>
      </div>
    </FadeReveal>
  );
}
