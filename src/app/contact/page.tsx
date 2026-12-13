import type { Metadata } from "next";
import { ContactPageContent } from "@/components/site/remaining-public-pages";

export const metadata: Metadata = {
  title: "Contact SkillForge",
  description: "Contact SkillForge by email, WhatsApp, or Instagram.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
