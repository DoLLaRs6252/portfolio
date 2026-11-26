import { VelocityMarquee } from "@/components/animation/VelocityMarquee";
import { site } from "@/lib/site";

export function StackMarqueeBand(): React.ReactElement {
  return (
    <section
      aria-label="Tech stack"
      className="border-t border-dashed border-line bg-surface py-8 text-ink sm:py-10"
    >
      <VelocityMarquee
        items={site.marqueeItems}
        className="text-[clamp(2.75rem,8vw,7rem)] leading-[1.2] font-semibold tracking-[-0.035em] lowercase"
      />
    </section>
  );
}
