import type { Metadata } from "next";
import { PricingPageContent } from "@/components/site/remaining-public-pages";

export const metadata: Metadata = {
  title: "Program Pricing",
  description: "Compare current SkillForge program pricing, duration, guidance, inclusions, and extension policies.",
};

export default function PricingPage() {
  return <PricingPageContent />;
}
