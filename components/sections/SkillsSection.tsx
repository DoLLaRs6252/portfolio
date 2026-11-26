import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { TagList } from "@/components/ui/TagList";
import { site } from "@/lib/site";

export function SkillsSection(): React.ReactElement {
  return (
    <SectionLayout id="skills" title={site.skillsTitle} tone="dark">
      <StaggerChildrenOnScroll className="border-b border-dashed border-line">
        {site.skillGroups.map((group) => (
          <div
            key={group.label}
            className="grid gap-4 border-t border-dashed border-line py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8"
          >
            <h3 className="label-mono text-ink-muted sm:pt-2">
              {group.label}
            </h3>
            <TagList items={group.items} />
          </div>
        ))}
      </StaggerChildrenOnScroll>
    </SectionLayout>
  );
}
