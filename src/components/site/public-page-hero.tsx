import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

type PublicPageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PublicPageHero({ eyebrow, title, description, children }: PublicPageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <Container className="relative py-16 sm:py-24">
        <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-accent">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
