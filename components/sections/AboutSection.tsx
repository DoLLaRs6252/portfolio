import { AnimatedTitleReveal } from "@/components/animation/AnimatedTitleReveal";
import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { site } from "@/lib/site";

export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="scroll-mt-14 border-b border-border-default bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <h2 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          <AnimatedTitleReveal text={site.aboutTitle} />
        </h2>
        <FadeInOnScroll delay={0.08} className="mt-10 max-w-2xl">
          <p className="text-lg leading-relaxed text-text-secondary sm:text-xl">
            {site.about}
          </p>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
