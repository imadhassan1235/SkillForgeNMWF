import type { Metadata } from "next";
import { ProgramsDirectory } from "@/components/site/programs-directory";

export const metadata: Metadata = {
  title: "Programs",
  description: "Compare SkillForge programs by learning structure, guidance, duration, and transparent pricing.",
};

export default function ProgramsPage() {
  return <ProgramsDirectory />;
}
