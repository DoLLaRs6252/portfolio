import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { SectionLayout } from "@/components/layout/SectionLayout";
import { site } from "@/lib/site";

export function AboutSection(): React.ReactElement {
  return (
    <SectionLayout id="about" title={site.aboutTitle}>
      <FadeInOnScroll delay={0.08}>
        <p className="max-w-3xl text-xl leading-snug tracking-tight text-ink sm:text-2xl lg:text-[1.75rem]">
          {site.about}
        </p>
      </FadeInOnScroll>
    </SectionLayout>
  );
}
