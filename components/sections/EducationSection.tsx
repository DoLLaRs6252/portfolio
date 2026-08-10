import { AnimatedTitleReveal } from "@/components/animation/AnimatedTitleReveal";
import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { site } from "@/lib/site";

export function EducationSection(): React.ReactElement {
  return (
    <section
      id="education"
      className="scroll-mt-14 bg-secondary py-20 text-text-light sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <h2 className="text-5xl font-semibold tracking-tight text-text-light sm:text-6xl lg:text-7xl">
          <AnimatedTitleReveal text={site.educationTitle} />
        </h2>

        <StaggerChildrenOnScroll className="mt-14 flex flex-col gap-10">
          {site.education.map((item) => (
            <article
              key={item.school}
              className="border-t border-text-light/20 pt-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-text-light sm:text-2xl">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-sm text-text-light/70 sm:text-base">
                    {item.credential}
                  </p>
                </div>
                <p className="shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-text-light/55">
                  {item.period}
                </p>
              </div>
            </article>
          ))}
        </StaggerChildrenOnScroll>
      </div>
    </section>
  );
}
