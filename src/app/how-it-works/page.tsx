import type { Metadata } from "next";
import { HowItWorksPageContent } from "@/components/site/remaining-public-pages";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Understand SkillForge’s manual application review, program offer, enrollment, and learning process.",
};

export default function HowItWorksPage() {
  return <HowItWorksPageContent />;
}
