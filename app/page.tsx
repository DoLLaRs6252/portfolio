"use client";

import { GradientBackground } from "@/components/background/GradientBackground";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillSection } from "@/components/sections/SkillSection";

export default function HomePage(): React.ReactElement {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* <SiteHeader /> */}
      <main className="flex-1">
        <section className=" overflow-hidden text-white">
          <GradientBackground />
          <HeroSection />
          <AboutSection />
          <SkillSection />
          <ProjectsSection />
          <ContactSection />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
