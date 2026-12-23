import { SectionHeaderReveal } from "@/components/animation/SectionHeaderReveal";
import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { BlueprintMarks } from "@/components/ui/BlueprintMarks";
import { WorkCase } from "@/components/ui/WorkCase";
import { getSectionIndex, site } from "@/lib/site";

export function ProjectsSection(): React.ReactElement {
  return (
    <section
      id="work"
      data-tone="light"
      className="relative scroll-mt-14 bg-surface py-24 text-ink sm:py-32"
    >
      <BlueprintMarks />
      <div className="px-5 sm:px-8 lg:px-12">
        <SectionHeaderReveal
          eyebrow={`(${getSectionIndex("work")})`}
          title={site.projectsTitle}
        />
        <StaggerChildrenOnScroll className="mt-12 border-b border-dashed border-line sm:mt-16">
          {site.work.map((item, index) => (
            <WorkCase key={item.id} index={index} item={item} />
          ))}
        </StaggerChildrenOnScroll>
      </div>
    </section>
  );
}
