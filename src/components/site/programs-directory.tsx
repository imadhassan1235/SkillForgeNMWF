import { ArrowRight, CalendarDays, Video } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteFooter, SiteNav, TracksSection } from "@/components/site";
import { ProgramCards } from "@/components/site/program-cards";
import { certificatePolicy, programs } from "@/data/programs";

export function ProgramsDirectory() {
  const navItems = [
    { label: "Programs", href: "/programs" },
    { label: "Tracks", href: "/#tracks" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <SiteNav items={navItems} action={{ label: "Apply", href: "/apply" }} />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
          <Container className="relative py-20 sm:py-28">
            <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-accent">SKILLFORGE PROGRAMS</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-6xl">Choose a practical path that fits how you learn.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">Compare the program structure, guidance and pricing. Each application is reviewed individually so your starting point and support needs can be considered.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2"><CalendarDays aria-hidden="true" className="size-4 text-accent" /> Six weeks or three months</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2"><Video aria-hidden="true" className="size-4 text-accent" /> Weekly live Google Meet</span>
            </div>
          </Container>
        </section>

        <Section>
          <Container>
            <SectionHeading eyebrow="COMPARE PROGRAMS" title="Different levels of structure and support." description="Review who each program is for, how training and guidance differ, and what each includes." />
            <ProgramCards programs={programs} />
            <p className="mt-7 max-w-4xl text-sm leading-6 text-muted">{certificatePolicy}</p>
          </Container>
        </Section>

        <TracksSection />

        <Section tone="surface">
          <Container className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold tracking-[0.16em] text-accent">NOT SURE WHERE TO START?</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Share your goals and current experience.</h2>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">Applications are reviewed manually. Program recommendations consider what you already know and the level of guidance you are looking for.</p>
            </div>
            <ButtonLink href="/apply" size="lg">Find Your Program <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
