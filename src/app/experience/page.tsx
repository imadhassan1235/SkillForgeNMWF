import type { Metadata } from "next";
import { ExperiencePageContent } from "@/components/site/remaining-public-pages";

export const metadata: Metadata = {
  title: "Learning Experience",
  description: "Explore SkillForge roadmaps, assignments, projects, mentor feedback, live sessions, and learning tools.",
};

export default function ExperiencePage() {
  return <ExperiencePageContent />;
}
