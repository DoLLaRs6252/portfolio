import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { StampIn } from "@/components/animation/StampIn";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { InkStamp } from "@/components/ui/InkStamp";
import { TimelineRow } from "@/components/ui/TimelineRow";
import { site } from "@/lib/site";

export function EducationSection(): React.ReactElement {
  return (
    <SectionLayout id="education" title={site.educationTitle}>
      <StaggerChildrenOnScroll className="border-b border-dashed border-line">
        {site.education.map((item) => (
          <TimelineRow
            key={item.school}
            period={item.period}
            title={item.school}
            subtitle={item.credential}
            aside={
              item.stamp ? (
                <StampIn>
                  <InkStamp label={item.stamp} />
                </StampIn>
              ) : undefined
            }
          />
        ))}
      </StaggerChildrenOnScroll>
    </SectionLayout>
  );
}
