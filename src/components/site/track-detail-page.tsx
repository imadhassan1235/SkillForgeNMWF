import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BarChart3,
  Code2,
  PanelsTopLeft,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteFooter, SiteNav } from "@/components/site";
import { certificatePolicy, programs } from "@/data/programs";
import type { LearningTrack, TrackIcon } from "@/data/tracks";

const trackIcons: Record<TrackIcon, LucideIcon> = {
  code: Code2,
  data: BarChart3,
  automation: Workflow,
  design: PanelsTopLeft,
  marketing: Bot,
};

type TrackDetailPageProps = {
  track: LearningTrack;
};

export function TrackDetailPage({ track }: TrackDetailPageProps) {
  const TrackIcon = trackIcons[track.icon];
  const navItems = [
    { label: "Programs", href: "/programs" },
    { label: "Tracks", href: "/#tracks" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <SiteNav items={navItems} action={{ label: "Apply", href: `/apply?track=${track.slug}` }} />
      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-40 -top-48 size-[32rem] rounded-full bg-accent/10 blur-[100px]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
          </div>
          <Container className="relative py-16 sm:py-24">
            <Link href="/programs" className="mb-10 inline-flex items-center gap-2 text-base font-medium text-muted transition-colors hover:text-foreground"><ArrowLeft aria-hidden="true" className="size-4" /> All programs</Link>
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-4xl">
                <Badge tone="accent" className="mb-6 gap-2"><TrackIcon aria-hidden="true" className="size-4" /> LEARNING TRACK</Badge>
                <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">{track.title}</h1>
                <p className="mt-7 max-w-3xl text-xl leading-8 text-muted sm:text-2xl sm:leading-9">{track.introduction}</p>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{track.overview}</p>
              </div>
              <div className="hidden size-36 items-center justify-center rounded-full border border-border bg-surface text-accent lg:flex">
                <TrackIcon aria-hidden="true" className="size-16" strokeWidth={1.25} />
              </div>
            </div>
            <ButtonLink href={`/apply?track=${track.slug}`} size="lg" className="mt-8">Apply to this track <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </section>

        <Section>
          <Container>
            <SectionHeading eyebrow="WHAT YOU’LL LEARN" title="Build understanding through guided practice." description="Explore the ideas, techniques, and tools that form this track. The depth and sequence are adapted to the program and learner level." />
            <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {track.learn.map((item) => (
                <li key={item} className="flex gap-4 border-t border-border pt-5 text-lg leading-8 text-muted"><span aria-hidden="true" className="mt-3 size-2 shrink-0 rounded-full bg-accent" />{item}</li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section tone="surface">
          <Container>
            <SectionHeading eyebrow="TOOLS & TECHNOLOGIES" title="Get familiar with the working toolkit." description="The exact tools used may vary as the curriculum and project level are matched to a program." />
            <div className="flex flex-wrap gap-3">
              {track.tools.map((tool) => <Badge key={tool} className="min-h-10 px-4 text-base">{tool}</Badge>)}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <SectionHeading eyebrow="LEARNING ROADMAP" title="A step-by-step route from foundations to practice." description="Move through the fundamentals before combining them in a larger piece of work. Your actual assignments may vary by program and level." />
            <ol className="grid gap-0 md:grid-cols-2 xl:grid-cols-5">
              {track.roadmap.map((step, index) => (
                <li key={step.title} className="relative border-t border-border py-6 md:px-5 md:first:pl-0 xl:first:pl-0">
                  <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-accent/40 text-sm font-semibold text-accent">0{index + 1}</span>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section tone="surface">
          <Container>
            <SectionHeading eyebrow="PRACTICAL PROJECT WORK" title="Put ideas into practice." description="Project work gives you a way to apply concepts, make decisions, and learn from feedback." />
            <div className="grid gap-4 md:grid-cols-3">
              {track.projectExamples.map((example, index) => (
                <div key={example} className="relative min-h-56 overflow-hidden rounded-card border border-border bg-surface p-6">
                  <div aria-hidden="true" className="absolute -bottom-10 -right-10 size-36 rounded-full border border-accent/20" />
                  <div className="relative flex h-full flex-col justify-between gap-10">
                    <span className="text-sm font-semibold tracking-wide text-accent">EXAMPLE 0{index + 1}</span>
                    <p className="text-lg font-medium leading-7 text-foreground">{example}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">These are illustrative project examples, not completed student work. Actual assignments and projects may vary by program and level.</p>
          </Container>
        </Section>

        <Section>
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading eyebrow="WHO THIS TRACK IS FOR" title="A place to start, wherever you’re building from." description="This track may suit you if one or more of these sound familiar." className="mb-6" />
              <ul className="space-y-4">
                {track.suitableFor.map((item) => <li key={item} className="flex gap-3 text-lg leading-7 text-muted"><span aria-hidden="true" className="mt-3 size-2 shrink-0 rounded-full bg-accent" />{item}</li>)}
              </ul>
            </div>
            <div className="rounded-card border border-border bg-surface p-6 sm:p-8">
              <p className="text-sm font-semibold tracking-[0.14em] text-accent">AVAILABLE PROGRAMS</p>
              <h2 className="mt-3 text-2xl font-semibold text-foreground">Choose your level of structure and guidance.</h2>
              <p className="mt-3 text-base leading-7 text-muted">All programs include a weekly live Google Meet session. Applications are reviewed manually to help recommend a suitable program.</p>
              <ul className="mt-6 space-y-4">
                {programs.map((program) => <li key={program.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-4"><span className="font-semibold text-foreground">{program.name}</span><span className="text-sm text-muted">{program.price} · {program.duration}</span></li>)}
              </ul>
              <ButtonLink href={`/apply?track=${track.slug}`} className="mt-7 w-full">Apply to this track <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
              <p className="mt-4 text-sm leading-6 text-muted">{certificatePolicy}</p>
            </div>
          </Container>
        </Section>

        <Section tone="surface">
          <Container>
            <SectionHeading eyebrow="TRACK FAQ" title="A few things to know." className="mb-8" />
            <div className="divide-y divide-border border-y border-border">
              {track.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                    {faq.question}<span aria-hidden="true" className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pt-4 pr-8 text-base leading-7 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-lg leading-8 text-muted">Ready to tell us what you want to learn? Applications are reviewed individually.</p>
              <ButtonLink href={`/apply?track=${track.slug}`} size="lg">Apply to this track <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
            </div>
          </Container>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
