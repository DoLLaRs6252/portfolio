import { AnimatedTitleReveal } from "@/components/animation/AnimatedTitleReveal";
import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { BubbleList } from "@/components/common/BubbleList";
import { site } from "@/lib/site";

export function SkillSection(): React.ReactElement {
  return (
    <section
      id="skills"
      className="scroll-mt-14 border-b border-border-default bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <h2 className="flex justify-center text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          <AnimatedTitleReveal text={site.skillsTitle} />
        </h2>
      </div>

      <StaggerChildrenOnScroll className="mx-auto mt-14 flex max-w-5xl flex-col gap-10 px-6 sm:px-8">
        {site.skillGroups.map((group) => (
          <div key={group.label} className="flex flex-col items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-text-secondary">
              {group.label}
            </p>
            <BubbleList className="justify-center" items={group.items} />
          </div>
        ))}
      </StaggerChildrenOnScroll>
    </section>
  );
}
