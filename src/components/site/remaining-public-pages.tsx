import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  ClipboardCheck,
  Compass,
  CreditCard,
  Mail,
  MessageCircle,
  PanelsTopLeft,
  Video,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProgramCards } from "@/components/site/program-cards";
import { PublicPageHero } from "@/components/site/public-page-hero";
import { PublicPageShell } from "@/components/site/public-page-shell";
import { certificatePolicy, programs } from "@/data/programs";

export function AboutPageContent() {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero
          eyebrow="ABOUT SKILLFORGE"
          title="Learning should lead to making."
          description="SkillForge helps learners develop practical technology skills through structured learning, real projects, feedback, and supervised internship-style experience."
          ><ButtonLink href="/how-it-works" variant="outline">How it works <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        </PublicPageHero>
        <Section>
          <Container className="grid gap-6 md:grid-cols-2">
            <Card className="p-7 sm:p-9">
              <p className="text-sm font-semibold tracking-[0.16em] text-accent">MISSION</p>
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Help learners turn knowledge into practical ability.</h2>
              <p className="mt-4 text-lg leading-8 text-muted">We bring learning structure, hands-on projects, and feedback together so people can practice technology skills and build work they understand.</p>
            </Card>
            <Card className="p-7 sm:p-9">
              <p className="text-sm font-semibold tracking-[0.16em] text-accent">VISION</p>
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Make learning active and connected to real problems.</h2>
              <p className="mt-4 text-lg leading-8 text-muted">As AI reshapes how people learn, work, and create, SkillForge aims to help learners develop the confidence to use modern tools thoughtfully and keep building.</p>
            </Card>
          </Container>
        </Section>
        <Section tone="surface">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="OUR APPROACH" title="Structure, practice, guidance." description="The work is not only about following lessons. It is about applying ideas, noticing what does not work, and improving with feedback." className="mb-0" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Learn with structure", text: "Follow a roadmap that builds from foundations toward applied work.", icon: BookOpenCheck },
                { title: "Practice on projects", text: "Use tasks and project work to apply concepts in context.", icon: PanelsTopLeft },
                { title: "Get useful feedback", text: "Use guidance and review to reflect and improve your work.", icon: MessageCircle },
                { title: "Build responsibly", text: "Explore technology and AI tools with attention to purpose, limits, and real needs.", icon: Compass },
              ].map(({ title, text, icon: Icon }) => (
                <div key={title} className="border-t border-border py-5">
                  <Icon aria-hidden="true" className="mb-4 size-5 text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted">{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
        <Section id="founder">
          <Container>
            <div className="grid gap-8 border-y border-border py-9 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-14">
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-accent">FOUNDER</p>
                <h2 className="mt-3 text-3xl font-semibold text-foreground">Imad Hassan</h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-muted">Imad Hassan is the founder of SkillForge. He is shaping the platform around practical technology, development, and learning, with an emphasis on structured study and supervised project work.</p>
                <a href="https://imad-portfolio-sigma.vercel.app/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-accent transition-colors hover:text-accent-hover">
                  Visit Imad&apos;s portfolio <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </Container>
        </Section>
        <Section tone="surface">
          <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div><h2 className="text-2xl font-semibold text-foreground">Explore a practical learning path.</h2><p className="mt-2 text-base text-muted">Compare programs and see how their levels of structure and guidance differ.</p></div>
            <ButtonLink href="/programs">Explore programs <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}

const applicationSteps = [
  { title: "Submit an application", text: "Share your preferred learning track, current knowledge, and what you hope to work toward.", icon: ClipboardCheck },
  { title: "Manual application review", text: "SkillForge reviews each application manually. Submission does not guarantee selection.", icon: BookOpenCheck },
  { title: "Discuss fit and support needs", text: "Your existing knowledge, track, goals, and the guidance you need are considered together.", icon: Compass },
  { title: "Receive a program offer", text: "SkillForge prepares a suitable program offer based on the review.", icon: BriefcaseBusiness },
  { title: "Review and accept", text: "Read the offer and decide whether you want to accept it.", icon: Check },
  { title: "Complete enrollment and payment verification", text: "After accepting the offer, complete the enrollment steps and payment verification shared with you.", icon: CreditCard },
  { title: "Get portal access and begin learning", text: "Once enrollment and payment verification are complete, SkillForge provides portal access so you can start your learning path.", icon: PanelsTopLeft },
];

export function HowItWorksPageContent() {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="HOW IT WORKS" title="A clear process from application to learning." description="Applications are reviewed individually so SkillForge can understand your current knowledge, goals, chosen track, and preferred level of guidance." >
          <ButtonLink href="/apply">Start an application <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        </PublicPageHero>
        <Section>
          <Container>
            <SectionHeading eyebrow="THE PROCESS" title="Seven steps to get started." description="A manual review comes before a program offer. You can review that offer before deciding whether to continue." />
            <ol className="grid gap-0 md:grid-cols-2 xl:grid-cols-3">
              {applicationSteps.map(({ title, text, icon: Icon }, index) => (
                <li key={title} className="border-t border-border py-6 md:px-6 md:first:pl-0">
                  <div className="mb-5 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full border border-accent/40 text-sm font-semibold text-accent">0{index + 1}</span><Icon aria-hidden="true" className="size-5 text-accent" /></div>
                  <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                  <p className="mt-3 text-base leading-7 text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
        <Section tone="surface">
          <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div><p className="text-sm font-semibold tracking-[0.16em] text-accent">A NOTE ABOUT SELECTION</p><h2 className="mt-3 text-2xl font-semibold text-foreground">Applying is the first step, not a guarantee.</h2><p className="mt-3 max-w-3xl text-lg leading-8 text-muted">Every application is considered manually. SkillForge uses the review to understand your fit and prepare a suitable offer; submitting the form alone does not guarantee selection.</p></div>
            <ButtonLink href="/programs" variant="outline">Compare programs</ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}

export function ExperiencePageContent() {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="THE LEARNING EXPERIENCE" title="Learn a concept. Put it to work. Improve with feedback." description="SkillForge combines structure and practice, with guidance shaped by the program you choose and the work you take on.">
          <ButtonLink href="/programs">Compare programs <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        </PublicPageHero>
        <Section>
          <Container>
            <SectionHeading eyebrow="A PRACTICAL RHYTHM" title="Build progress through regular practice." description="Each part of the experience supports a different step in learning and applying new skills." />
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Structured learning roadmap", text: "Work through a learning path that introduces foundations and builds toward applied work.", icon: BookOpenCheck },
                { title: "Weekly tasks and assignments", text: "Practice regularly and use assignments to check your understanding.", icon: Check },
                { title: "Practical projects", text: "Apply ideas in project work that may vary by track, program, and level.", icon: PanelsTopLeft },
                { title: "Mentor guidance and feedback", text: "Ask questions, get guidance, and use feedback to refine your approach.", icon: MessageCircle },
                { title: "Weekly live Google Meet", text: "All three programs include a weekly live session online through Google Meet.", icon: Video },
                { title: "GitHub and portfolio development", text: "Build familiarity with presenting and organizing your work. The level of guidance varies by program.", icon: BriefcaseBusiness },
              ].map(({ title, text, icon: Icon }) => (
                <div key={title} className="border-t border-border py-6">
                  <Icon aria-hidden="true" className="mb-5 size-5 text-accent" />
                  <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                  <p className="mt-3 text-base leading-7 text-muted">{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
        <Section tone="surface">
          <Container>
            <SectionHeading eyebrow="GUIDANCE LEVELS" title="Choose the kind of support that fits." description="Guided training and limited-guidance internship-style work serve different starting points and learning preferences." />
            <div className="grid gap-5 md:grid-cols-2">
              <Card className="p-7 sm:p-9">
                <p className="text-sm font-semibold tracking-[0.14em] text-accent">TRAINING + FREQUENT GUIDANCE</p>
                <h2 className="mt-4 text-2xl font-semibold text-foreground">Forge Guided</h2>
                <p className="mt-4 text-lg leading-8 text-muted">Includes training and internship-style practical experience, with more frequent mentor guidance, regular progress check-ins, and project feedback.</p>
              </Card>
              <Card className="p-7 sm:p-9">
                <p className="text-sm font-semibold tracking-[0.14em] text-accent">EXISTING KNOWLEDGE + LIMITED GUIDANCE</p>
                <h2 className="mt-4 text-2xl font-semibold text-foreground">Forge Intern</h2>
                <p className="mt-4 text-lg leading-8 text-muted">For learners with foundational knowledge who are ready to apply it through practical tasks and projects, with limited guidance.</p>
              </Card>
            </div>
            <p className="mt-5 text-base leading-7 text-muted">All programs include a weekly live Google Meet session. WhatsApp Community supports communication, and Google Classroom is a supporting learning tool; neither replaces the SkillForge platform.</p>
          </Container>
        </Section>
        <Section>
          <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div><h2 className="text-2xl font-semibold text-foreground">See the program details.</h2><p className="mt-2 text-base text-muted">Review how duration and support differ across the three options.</p></div>
            <ButtonLink href="/pricing">View pricing <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}

export function PricingPageContent() {
  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="PROGRAM PRICING" title="Clear program options and pricing." description="Compare duration, structure, guidance, and inclusions using the approved SkillForge program details. All programs include a weekly live Google Meet session.">
          <ButtonLink href="/how-it-works" variant="outline">Understand the application process <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        </PublicPageHero>
        <Section>
          <Container>
            <SectionHeading eyebrow="COMPARE OPTIONS" title="Choose your learning structure." description="Prices and program details are shown as currently approved. Applications are reviewed manually to help determine a suitable fit." />
            <ProgramCards programs={programs} />
            <Card className="mt-8 p-6 sm:p-8">
              <div className="flex items-start gap-4"><Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" /><div><h2 className="text-lg font-semibold text-foreground">Completion and certificates</h2><p className="mt-2 text-base leading-7 text-muted">{certificatePolicy}</p></div></div>
            </Card>
          </Container>
        </Section>
        <Section tone="surface">
          <Container className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div><h2 className="text-2xl font-semibold text-foreground">Need help deciding?</h2><p className="mt-2 max-w-3xl text-lg leading-8 text-muted">Your application is reviewed in context of your current knowledge, preferred track, goals, and guidance requirements.</p></div>
            <ButtonLink href="/apply">Apply to SkillForge <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}

export function ContactPageContent() {
  const contactMethods = [
    { label: "Email", value: "skillforge.careers.pk@gmail.com", href: "mailto:skillforge.careers.pk@gmail.com", description: "Send an email to SkillForge.", icon: Mail },
    { label: "WhatsApp", value: "+923229895182", href: "https://wa.me/923229895182", description: "Open a WhatsApp conversation.", icon: MessageCircle },
    { label: "Instagram", value: "@skillforge.careers", href: "https://www.instagram.com/skillforge.careers/?hl=en", description: "Visit SkillForge on Instagram.", icon: PanelsTopLeft },
  ];

  return (
    <PublicPageShell>
      <main>
        <PublicPageHero eyebrow="CONTACT" title="Get in touch with SkillForge." description="Use one of the official channels below for questions about programs, tracks, and the application process." />
        <Section>
          <Container>
            <SectionHeading eyebrow="OFFICIAL CONTACT" title="Choose the channel that works for you." description="These links open your email app, WhatsApp, or Instagram. No contact form is connected on this page." />
            <div className="grid gap-4 md:grid-cols-3">
              {contactMethods.map(({ label, value, href, description, icon: Icon }) => (
                <Card key={label} className="flex h-full flex-col p-6 sm:p-8">
                  <Icon aria-hidden="true" className="size-6 text-accent" />
                  <p className="mt-6 text-sm font-semibold tracking-[0.14em] text-muted">{label.toUpperCase()}</p>
                  <a href={href} target={label === "Instagram" || label === "WhatsApp" ? "_blank" : undefined} rel={label === "Instagram" || label === "WhatsApp" ? "noreferrer" : undefined} className="mt-2 break-words text-lg font-semibold text-foreground transition-colors hover:text-accent">{value}</a>
                  <p className="mt-3 text-base leading-7 text-muted">{description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
        <Section tone="surface">
          <Container className="max-w-content">
            <p className="text-lg leading-8 text-muted">Looking to join a program? Start with an application. Applications are reviewed manually, and submission does not guarantee selection.</p>
            <ButtonLink href="/apply" className="mt-6">Explore the application process <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
          </Container>
        </Section>
      </main>
    </PublicPageShell>
  );
}
