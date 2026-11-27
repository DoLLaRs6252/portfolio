import { CursorGlow } from "@/components/animation/CursorGlow";
import { ScrollTickRail } from "@/components/animation/ScrollTickRail";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { StackMarqueeBand } from "@/components/sections/StackMarqueeBand";
import { TerminalDialog } from "@/components/ui/TerminalDialog";

export default function HomePage(): React.ReactElement {
  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <SiteHeader />
      <ScrollTickRail />
      <CursorGlow />
      <main className="flex-1 overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <StackMarqueeBand />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <TerminalDialog />
    </div>
  );
}
