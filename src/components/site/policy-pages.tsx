import { ArrowRight, BookOpenCheck, MessageCircle, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PublicPageHero } from "@/components/site/public-page-hero";
import { PublicPageShell } from "@/components/site/public-page-shell";
import { certificatePolicy, programs } from "@/data/programs";
import type { PolicySection } from "@/data/legal-policies";

type PolicyDocumentProps = {
  title: string;
  description: string;
  sections: PolicySection[];
};

function DraftReviewNotice() {
  return (
    <div className="border-l-2 border-accent bg-surface px-5 py-4 sm:px-6">
      <p className="font-semibold text-foreground">Policy draft for business review</p>
      <p className="mt-1 text-sm leading-6 text-muted">This page is a draft, not legal advice or a finalized policy. Any item marked [BUSINESS APPROVAL REQUIRED] remains unresolved and must be reviewed before publication.</p>
    </div>
  );
}

export function PolicyDocumentPage({ title, description, sections }: PolicyDocumentProps) {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="SKILLFORGE POLICY DRAFT" title={title} description={description} />
        <Section>
          <Container width="content">
            <DraftReviewNotice />
            <article className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
              {sections.map((section, index) => (
                <section key={section.title} aria-labelledby={`policy-section-${index}`} className="border-b border-border pb-8 last:border-b-0">
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h2 id={`policy-section-${index}`} className="text-2xl font-semibold tracking-tight text-foreground">{section.title}</h2>
                    {section.approvalRequired && <Badge tone="accent">[BUSINESS APPROVAL REQUIRED]</Badge>}
                  </div>
                  <div className="mt-4 max-w-3xl space-y-4 text-base leading-8 text-muted sm:text-lg">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.bullets && (
                      <ul className="list-disc space-y-2 pl-6 marker:text-accent">
                        {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </article>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}

export function ProgramPolicyPage() {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="PROGRAM POLICY DRAFT" title="Shared expectations for practical learning." description="These program guidelines describe the approved durations, weekly sessions, project work, evaluation, and certificate requirements for SkillForge programs." />
        <Section>
          <Container>
            <DraftReviewNotice />
            <SectionHeading eyebrow="PROGRAM STRUCTURE" title="Program-specific duration and extensions." description="Prices and durations below use the shared SkillForge program data. Extensions, where listed, remain subject to approval." className="mt-12" />
            <div className="grid gap-5 lg:grid-cols-3">
              {programs.map((program) => (
                <Card key={program.slug} className="flex h-full flex-col p-6 sm:p-7">
                  <p className="text-sm font-semibold tracking-[0.12em] text-accent">{program.name}</p>
                  <p className="mt-5 text-2xl font-semibold text-foreground">{program.duration}</p>
                  <p className="mt-2 text-lg font-medium text-foreground">{program.price} <span className="text-base font-normal text-muted">{program.billing}</span></p>
                  {program.total && <p className="mt-1 text-sm text-muted">{program.total}</p>}
                  <p className="mt-5 text-base leading-7 text-muted">{program.suitableFor}</p>
                  <p className="mt-4 text-base leading-7 text-muted">{program.training}</p>
                  <p className="mt-4 border-t border-border pt-4 text-base leading-7 text-muted">{program.guidance}</p>
                  {program.extension && <p className="mt-auto border-t border-border pt-4 text-sm leading-6 text-muted">{program.extension}</p>}
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section tone="surface">
          <Container>
            <SectionHeading eyebrow="SHARED LEARNING EXPECTATIONS" title="Practice, feedback, and completion." />
            <div className="grid gap-5 md:grid-cols-3">
              <Card className="p-6"><Video aria-hidden="true" className="size-5 text-accent" /><h2 className="mt-4 text-lg font-semibold text-foreground">Weekly live session</h2><p className="mt-2 text-base leading-7 text-muted">Every program includes a weekly live Google Meet session.</p></Card>
              <Card className="p-6"><BookOpenCheck aria-hidden="true" className="size-5 text-accent" /><h2 className="mt-4 text-lg font-semibold text-foreground">Tasks and projects</h2><p className="mt-2 text-base leading-7 text-muted">Programs include assignments and practical projects appropriate to the program and learner level.</p></Card>
              <Card className="p-6"><MessageCircle aria-hidden="true" className="size-5 text-accent" /><h2 className="mt-4 text-lg font-semibold text-foreground">Feedback and resubmission</h2><p className="mt-2 text-base leading-7 text-muted">Feedback is provided as part of the program experience. Resubmission may be available where applicable; no fixed number of attempts or review timeframe is set here.</p></Card>
            </div>
            <div className="mt-8 max-w-4xl border-l-2 border-accent pl-5">
              <h2 className="text-xl font-semibold text-foreground">Final evaluation and certificate</h2>
              <p className="mt-2 text-base leading-7 text-muted">{certificatePolicy}</p>
            </div>
          </Container>
        </Section>
        <Section>
          <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div><h2 className="text-2xl font-semibold text-foreground">Compare program options</h2><p className="mt-2 text-base text-muted">Review the full program descriptions and decide what fits your starting point.</p></div>
            <ButtonLink href="/programs">View programs <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}
