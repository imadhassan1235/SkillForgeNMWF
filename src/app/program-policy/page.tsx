import type { Metadata } from "next";
import { ProgramPolicyPage } from "@/components/site/policy-pages";

export const metadata: Metadata = {
  title: "Program Policy Draft",
  description: "Review SkillForge program durations, approved extension rules, weekly live sessions, practical work, and completion requirements.",
};

export default function ProgramPolicyRoute() {
  return <ProgramPolicyPage />;
}
