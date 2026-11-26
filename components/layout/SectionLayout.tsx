import { SectionHeaderReveal } from "@/components/animation/SectionHeaderReveal";
import { BlueprintMarks } from "@/components/ui/BlueprintMarks";
import { getSectionIndex } from "@/lib/site";

type SectionTone = "light" | "dark";

type SectionLayoutProps = {
  id: string;
  title: string;
  lead?: string;
  tone?: SectionTone;
  children: React.ReactNode;
};

/** Shared editorial grid: sticky section label on the left, content on the right. */
export function SectionLayout({
  id,
  title,
  lead,
  tone = "light",
  children,
}: SectionLayoutProps): React.ReactElement {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`relative scroll-mt-14 bg-surface py-24 text-ink sm:py-32 ${tone === "dark" ? "glow-surface" : ""}`}
    >
      <BlueprintMarks />
      <div className="grid gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionHeaderReveal
            eyebrow={`(${getSectionIndex(id)})`}
            title={title}
            lead={lead}
          />
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
