import type { Metadata } from "next";
import { ApplicationWizard } from "@/components/application/application-wizard";

export const metadata: Metadata = {
  title: "Apply to SkillForge",
  description: "Share your learning goals, experience, and preferred track through the SkillForge application preview.",
};

export default function ApplyPage() {
  return <ApplicationWizard />;
}
