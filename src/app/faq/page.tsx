import type { Metadata } from "next";
import { FaqBrowser } from "@/components/site/faq-browser";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Search answers about SkillForge eligibility, programs, pricing, learning, completion, and outcomes.",
};

export default function FaqPage() {
  return <FaqBrowser />;
}
