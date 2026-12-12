import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type CtaSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel: string;
  actionHref: string;
};

export function CtaSection({
  eyebrow = "SKILLFORGE",
  title,
  description,
  actionLabel,
  actionHref,
}: CtaSectionProps) {
  return (
    <Section tone="surface">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-card border border-border bg-surface p-7 shadow-card sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-accent">{eyebrow}</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            {description && <p className="mt-4 text-lg leading-8 text-muted">{description}</p>}
          </div>
          <ButtonLink href={actionHref} size="lg" className="shrink-0">
            {actionLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
