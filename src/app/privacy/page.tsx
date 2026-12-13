import type { Metadata } from "next";
import { PolicyDocumentPage } from "@/components/site/policy-pages";
import { privacyPolicySections } from "@/data/legal-policies";

export const metadata: Metadata = {
  title: "Privacy Policy Draft",
  description: "Review the SkillForge privacy policy draft and the information-handling details pending business confirmation.",
};

export default function PrivacyPage() {
  return (
    <PolicyDocumentPage
      title="Privacy Policy"
      description="A draft describing how information is intended to be handled across applications, enrollment, and student learning. Confirm the final wording against the live systems before publication."
      sections={privacyPolicySections}
    />
  );
}
