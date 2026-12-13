import Link from "next/link";
import { Container } from "@/components/ui/container";

const footerLinks = [
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Experience", href: "/experience" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Program policy", href: "/program-policy" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-base font-bold tracking-[0.14em] text-foreground">
            SKILLFORGE
          </Link>
          <p className="mt-2 text-base text-muted">Learn. Build. Experience.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3">
          {footerLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-base text-muted transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <address id="contact" className="flex flex-col items-start gap-3 text-base not-italic text-muted">
          <a className="transition-colors hover:text-foreground" href="mailto:skillforge.careers.pk@gmail.com">
            skillforge.careers.pk@gmail.com
          </a>
          <a className="transition-colors hover:text-foreground" href="https://wa.me/923229895182">
            WhatsApp: +92 322 989 5182
          </a>
          <a
            className="transition-colors hover:text-foreground"
            href="https://www.instagram.com/skillforge.careers/?hl=en"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </address>
      </Container>
      <Container className="border-t border-border py-5 text-sm text-muted">
        © {new Date().getFullYear()} SkillForge
      </Container>
    </footer>
  );
}
