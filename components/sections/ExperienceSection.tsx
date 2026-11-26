import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { TimelineRow } from "@/components/ui/TimelineRow";
import { site } from "@/lib/site";

export function ExperienceSection(): React.ReactElement {
  return (
    <SectionLayout
      id="experience"
      title={site.experienceTitle}
      lead={site.experienceLead}
      tone="dark"
    >
      <StaggerChildrenOnScroll className="border-b border-dashed border-line">
        {site.experience.map((item) => (
          <TimelineRow
            key={`${item.client}-${item.period}`}
            period={item.period}
            title={item.client}
            subtitle={item.role}
          />
        ))}
      </StaggerChildrenOnScroll>
    </SectionLayout>
  );
}
