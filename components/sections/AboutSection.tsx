import { site } from "@/lib/site";
import { FadeInOnScroll } from "../animation/FadeInOnScroll";
import { AnimatedTitleReveal } from "../animation/AnimatedTitleReveal";

export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="flex-col justify-around min-h-screen scroll-mt-14 py-20 sm:py-20"
      style={{
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <h2 className="flex text-6xl justify-center font-semibold tracking-tight text-foreground px-10">
        <AnimatedTitleReveal text={site.aboutTitle} />
      </h2>
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <FadeInOnScroll>
          <p
            className="mt-4 max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {site.about}
          </p>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
