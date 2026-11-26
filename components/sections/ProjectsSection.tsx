import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { WorkCase } from "@/components/ui/WorkCase";
import { site } from "@/lib/site";

export function ProjectsSection(): React.ReactElement {
  return (
    <SectionLayout id="work" title={site.projectsTitle}>
      <StaggerChildrenOnScroll
        className="border-b border-dashed border-line"
        stagger={0.1}
      >
        {site.work.map((item, index) => (
          <WorkCase key={item.title} index={index} item={item} />
        ))}
      </StaggerChildrenOnScroll>
    </SectionLayout>
  );
}
