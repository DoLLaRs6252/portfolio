import { TitleScrollReveal } from "@/components/animation/TitleScrollReveal";
import { site } from "@/lib/site";
import { FadeReveal } from "../animation/FadeReveal";

export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="flex-col justify-around min-h-screen scroll-mt-14 border-b border-black/8 py-20 dark:border-white/15 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2 className="flex text-6xl justify-center font-semibold tracking-tight text-foreground py-10">
          <TitleScrollReveal text={site.aboutTitle} />
        </h2>
        <FadeReveal>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {site.about}
          </p>
        </FadeReveal>
      </div>
    </section>
  );
}
