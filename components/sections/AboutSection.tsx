import { site } from "@/lib/site";
import { FadeInOnScroll } from "../animation/FadeInOnScroll";
import { AnimatedTitleReveal } from "../animation/AnimatedTitleReveal";

export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="min-h-screen scroll-mt-14 border-b border-border-default py-20 sm:py-20"
    >
      <h2 className="flex text-6xl justify-center font-semibold tracking-tight text-foreground px-10">
        <AnimatedTitleReveal text={site.aboutTitle} />
      </h2>
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <FadeInOnScroll>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {site.about}
          </p>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
