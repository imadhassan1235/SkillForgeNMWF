import {
  AboutSection,
  ExperienceSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  ProgramsSection,
  ProjectLearningSection,
  SiteFooter,
  SiteNav,
  TracksSection,
  ValueStrip,
  WhySkillForgeSection,
} from "@/components/site";

export default function HomePage() {
  return (
    <>
      <SiteNav action={{ label: "Apply", href: "/apply" }} />
      <main>
        <HeroSection />
        <ValueStrip />
        <WhySkillForgeSection />
        <ProgramsSection />
        <TracksSection />
        <HowItWorksSection />
        <ExperienceSection />
        <ProjectLearningSection />
        <AboutSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
