import { GradientBackground } from "@/components/background/GradientBackground";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function HomePage(): React.ReactElement {
  return (
    <div className="flex min-h-dvh flex-col bg-zinc-50 dark:bg-black">
      {/* <SiteHeader /> */}
      <main className="flex-1 bg-white dark:bg-black">
        <section className="relative overflow-hidden text-white">
          <GradientBackground />

          <div className="relative z-10">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <ContactSection />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
