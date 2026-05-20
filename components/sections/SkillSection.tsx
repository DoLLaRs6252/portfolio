import { site } from "@/lib/site";
import { FadeReveal } from "../animation/FadeReveal";
import { BubbleList } from "../common/BubbleList";
import { BoxReveal } from "../animation/BoxReveal";
import { TitleReveal } from "../animation/TitleReveal";

export function SkillSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="flex-col items-center justify-center scroll-mt-14 py-20 sm:py-20"
      style={{
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2 className="flex text-6xl justify-center font-semibold tracking-tight text-foreground py-10">
          <TitleReveal text={site.skillsTiTle} />
        </h2>
      </div>
      <BoxReveal className="w-screen px-6 sm:px-8" delay={0.8}>
        <BubbleList className="justify-center" items={site.skills} />
      </BoxReveal>
    </section>
  );
}
