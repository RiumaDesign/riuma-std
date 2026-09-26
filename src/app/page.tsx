import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { PlatformHub } from "@/components/PlatformHub";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { JournalSection } from "@/components/JournalSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <SelectedWork />
      <PlatformHub />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <JournalSection />
      <ContactSection />
    </div>
  );
}
