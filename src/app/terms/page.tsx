import type { Metadata } from "next";
import { PolicyDocumentPage } from "@/components/site/policy-pages";
import { termsSections } from "@/data/legal-policies";

export const metadata: Metadata = {
  title: "Terms & Conditions Draft",
  description: "Review the SkillForge terms and conditions draft, including application, enrollment, access, project, and completion terms.",
};

export default function TermsPage() {
  return (
    <PolicyDocumentPage
      title="Terms & Conditions"
      description="Draft terms for using the SkillForge website and participating in a program. Items requiring a business decision are clearly identified for review."
      sections={termsSections}
    />
  );
}
