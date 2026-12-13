import type { Metadata } from "next";
import { AboutPageContent } from "@/components/site/remaining-public-pages";

export const metadata: Metadata = {
  title: "About SkillForge",
  description: "Learn about SkillForge’s practical learning philosophy, mission, and founder Imad Hassan.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
