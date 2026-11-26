import { ScrollWordHighlight } from "@/components/animation/ScrollWordHighlight";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { site } from "@/lib/site";

export function AboutSection(): React.ReactElement {
  return (
    <SectionLayout id="about" title={site.aboutTitle}>
      <ScrollWordHighlight
        text={site.about}
        className="max-w-3xl text-xl leading-snug tracking-tight text-ink sm:text-2xl lg:text-[1.75rem]"
      />
    </SectionLayout>
  );
}
