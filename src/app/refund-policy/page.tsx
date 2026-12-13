import type { Metadata } from "next";
import { PolicyDocumentPage } from "@/components/site/policy-pages";
import { refundPolicySections } from "@/data/legal-policies";

export const metadata: Metadata = {
  title: "Refund Policy Draft",
  description: "SkillForge refund policy draft. Eligibility, cancellation deadlines, processing times, and deductions require business approval.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyDocumentPage
      title="Refund Policy"
      description="This draft outlines the areas a refund policy needs to address. Refund eligibility and operational terms have not been finalized; each unresolved item is marked for business approval."
      sections={refundPolicySections}
    />
  );
}
