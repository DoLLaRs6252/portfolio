import { AnimatedTitleReveal } from "@/components/animation/AnimatedTitleReveal";
import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { site } from "@/lib/site";

export function ProjectsSection(): React.ReactElement {
  return (
    <section
      id="work"
      className="scroll-mt-14 border-b border-border-default bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <h2 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          <AnimatedTitleReveal text={site.projectsTitle} />
        </h2>

        <StaggerChildrenOnScroll
          className="mt-14 flex flex-col"
          stagger={0.1}
        >
          {site.work.map((item) => {
            const inner = (
              <>
                <span className="block text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {item.label}
                </span>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                  {item.description}
                </p>
              </>
            );

            return (
              <div
                key={item.label}
                className="border-t border-border-default py-8"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-opacity hover:opacity-80 [&_span]:hover:underline"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </StaggerChildrenOnScroll>
      </div>
    </section>
  );
}
