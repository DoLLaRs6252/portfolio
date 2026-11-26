import { CommitTimeline } from "@/components/animation/CommitTimeline";
import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { CommitDot } from "@/components/ui/CommitDot";
import { TimelineRow } from "@/components/ui/TimelineRow";
import { isOngoingPeriod } from "@/lib/period";
import { site } from "@/lib/site";

export function ExperienceSection(): React.ReactElement {
  return (
    <SectionLayout
      id="experience"
      title={site.experienceTitle}
      lead={site.experienceLead}
      tone="dark"
    >
      <CommitTimeline>
        <StaggerChildrenOnScroll className="border-b border-dashed border-line">
          {site.experience.map((item) => {
            const current = isOngoingPeriod(item.period);

            return (
              <TimelineRow
                key={`${item.client}-${item.period}`}
                period={item.period}
                title={item.client}
                subtitle={item.role}
                marker={<CommitDot current={current} />}
                badge={current ? site.experienceCurrentBadge : undefined}
              />
            );
          })}
        </StaggerChildrenOnScroll>
      </CommitTimeline>
    </SectionLayout>
  );
}
