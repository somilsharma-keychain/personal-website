import { BuildSection } from "@/components/sections/build-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SiteHeader } from "@/components/layout/site-header";
import { SkillsSection } from "@/components/sections/skills-section";
import { StructuredData } from "@/components/seo/structured-data";
import { WritingSection } from "@/components/sections/writing-section";

export default function Home() {
  return (
    <>
      <StructuredData />

      <main className="page-shell">
        <div className="ambient ambient-a" />
        <div className="ambient ambient-b" />

        <SiteHeader />
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <WritingSection />
        <BuildSection />
        <ContactSection />
      </main>
    </>
  );
}
