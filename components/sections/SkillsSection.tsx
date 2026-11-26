import { StaggerChildrenOnScroll } from "@/components/animation/StaggerChildrenOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { InteractiveTagList } from "@/components/ui/InteractiveTagList";
import { site } from "@/lib/site";

export function SkillsSection(): React.ReactElement {
  return (
    <SectionLayout id="skills" title={site.skillsTitle} tone="dark">
      <p className="label-mono mb-5 hidden text-ink-muted pointer-fine:block">
        {site.skillsHint}
      </p>
      <StaggerChildrenOnScroll className="border-b border-dashed border-line">
        {site.skillGroups.map((group) => (
          <div
            key={group.label}
            data-skill-row
            className="relative grid gap-4 border-t border-dashed border-line py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8"
          >
            <h3 className="label-mono text-ink-muted sm:pt-2">{group.label}</h3>
            <InteractiveTagList items={group.items} />
          </div>
        ))}
      </StaggerChildrenOnScroll>
    </SectionLayout>
  );
}
