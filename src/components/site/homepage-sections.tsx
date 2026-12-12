import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Check,
  Code2,
  Compass,
  GraduationCap,
  Layers3,
  MessageCircle,
  PanelsTopLeft,
  PenTool,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const programs = [
  {
    name: "FORGE INTERN",
    price: "PKR 1,100",
    billing: "one-time · 6 weeks",
    audience: "For learners who already have some knowledge and want to put it into practice.",
    features: [
      "Practical tasks and project work",
      "Limited mentor guidance and weekly progress",
      "Weekly live Google Meet session",
      "GitHub and portfolio guidance",
      "Final evaluation",
    ],
    extension: "Extension of up to 2 weeks may be approved.",
  },
  {
    name: "FORGE GUIDED",
    price: "PKR 2,500",
    billing: "one-time · 6 weeks",
    audience: "For learners who want more frequent guidance while building project experience.",
    features: [
      "Internship-style practical project experience",
      "More frequent mentor guidance and check-ins",
      "Project feedback and weekly live Google Meet",
      "GitHub and portfolio guidance",
      "Final evaluation",
    ],
    extension: "Extension of up to 4 weeks may be approved.",
  },
  {
    name: "FORGE ACADEMY",
    price: "PKR 6,500",
    billing: "per month · 3 months",
    audience: "For beginners who prefer a structured path through foundations and supervised practice.",
    features: [
      "Structured beginner-friendly learning",
      "Foundations and practical exercises",
      "AI tools and modern workflows where relevant",
      "Supervised projects and career readiness",
      "Weekly live Google Meet session",
    ],
    extension: "Standard 3-month total: PKR 19,500.",
  },
];

const tracks: Array<{ name: string; slug: string; description: string; icon: LucideIcon }> = [
  {
    name: "Web Development",
    slug: "web-development",
    description: "Build for the web, from core foundations to useful interfaces and applications.",
    icon: Code2,
  },
  {
    name: "AI & Data Science",
    slug: "ai-data-science",
    description: "Explore data, machine learning concepts and practical AI applications.",
    icon: Search,
  },
  {
    name: "AI Automation & Agents",
    slug: "ai-automation-agents",
    description: "Learn how AI tools and connected workflows can help solve practical problems.",
    icon: Workflow,
  },
  {
    name: "UI/UX Design",
    slug: "ui-ux-design",
    description: "Shape clear, thoughtful digital experiences through research and design practice.",
    icon: PanelsTopLeft,
  },
  {
    name: "Digital Marketing & SEO",
    slug: "digital-marketing-seo",
    description: "Build practical skills in content, discoverability and digital campaigns.",
    icon: Compass,
  },
];

const processSteps = [
  { title: "Apply", description: "Tell us about your interests, experience and goals." },
  { title: "Application review", description: "The team reviews each application manually." },
  { title: "Program offer", description: "Receive a recommendation based on your current knowledge and support needs." },
  { title: "Accept & enroll", description: "Review the offer and complete enrollment before your program begins." },
  { title: "Learn, build & get feedback", description: "Follow your learning path, work on projects and get guidance." },
];

const experienceItems = [
  { title: "Structured roadmap", description: "A clear path through the concepts and work in your selected program.", icon: Layers3 },
  { title: "Weekly tasks & assignments", description: "Practice regularly and make progress through purposeful work.", icon: Check },
  { title: "Practical projects", description: "Apply what you learn by working through real-world project briefs.", icon: Code2 },
  { title: "Mentor guidance & feedback", description: "Get direction and feedback as you work through challenges.", icon: MessageCircle },
  { title: "Weekly live sessions", description: "Join a weekly live Google Meet session with your cohort.", icon: GraduationCap },
  { title: "Portfolio & community", description: "Develop your GitHub and portfolio, with WhatsApp Community and Google Classroom as supporting tools.", icon: BriefcaseBusiness },
];

const faqItems = [
  {
    question: "Is SkillForge suitable for beginners?",
    answer: "Forge Academy is designed as a structured beginner-friendly option. Forge Guided includes training and more frequent guidance. Forge Intern is intended for learners who already have some knowledge.",
  },
  {
    question: "What is the difference between the three programs?",
    answer: "Forge Intern focuses on practical tasks for learners with some prior knowledge and includes limited guidance. Forge Guided adds training, more frequent mentor check-ins and project feedback. Forge Academy is a three-month structured learning path for beginners.",
  },
  {
    question: "Do I need prior experience?",
    answer: "Prior knowledge is useful for Forge Intern. Forge Academy starts with foundations, and Forge Guided includes training. The application review helps recommend an option based on your current knowledge and goals.",
  },
  {
    question: "How does the application process work?",
    answer: "Submit an application with your interests and goals. Applications are reviewed manually, then SkillForge shares a program offer based on your background and support requirements.",
  },
  {
    question: "Is a job guaranteed?",
    answer: "No. SkillForge offers learning, project experience and career-readiness guidance. It does not guarantee a job or employment outcome.",
  },
  {
    question: "When is the certificate issued?",
    answer: "Certificates are awarded only after you complete the program requirements and pass the final evaluation.",
  },
  {
    question: "Are sessions online?",
    answer: "Yes. The weekly live session is held online through Google Meet. WhatsApp Community and Google Classroom support the learning experience.",
  },
  {
    question: "Can I extend my program?",
    answer: "An extension may be approved when appropriate. Forge Intern extensions can be up to 2 additional weeks, and Forge Guided extensions can be up to 4 additional weeks. Extensions are subject to approval.",
  },
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-48 -top-48 size-[36rem] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>
      <Container className="grid min-h-[calc(100svh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div className="max-w-3xl">
          <Badge tone="accent" className="mb-7 gap-2">
            <Sparkles aria-hidden="true" className="size-4" />
            Practical learning for an AI era
          </Badge>
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">
            Don&apos;t Just Watch the Future. <span className="text-accent">Learn to Build It.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            AI is changing how we learn, work and create. SkillForge helps you build practical skills, work on meaningful projects and learn with guidance—so you can take part in solving real problems.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#programs" size="lg">
              Explore Programs <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="outline" size="lg">
              How It Works <ArrowDown aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
          <p className="mt-7 text-sm font-medium tracking-wide text-muted">Learn. Build. Experience.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[35rem]" role="img" aria-label="Illustrative learning and project workflow">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] border border-border/70" />
          <div className="relative overflow-hidden rounded-card border border-border bg-[#111] p-5 shadow-card sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-control border border-accent/30 bg-accent/10 text-accent">
                  <Layers3 aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">A learning path</p>
                  <p className="text-sm text-muted">Explore · Build · Refine</p>
                </div>
              </div>
              <span className="size-2 rounded-full bg-accent" />
            </div>
            <div className="relative grid gap-3 py-7 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
              <div className="rounded-control border border-border bg-surface p-4">
                <Bot aria-hidden="true" className="mb-5 size-5 text-accent" />
                <p className="font-medium text-foreground">Learn</p>
                <p className="mt-1 text-sm text-muted">Build foundations</p>
              </div>
              <ArrowRight aria-hidden="true" className="mx-auto size-4 rotate-90 text-muted sm:rotate-0" />
              <div className="rounded-control border border-accent/40 bg-accent/5 p-4">
                <Code2 aria-hidden="true" className="mb-5 size-5 text-accent" />
                <p className="font-medium text-foreground">Build</p>
                <p className="mt-1 text-sm text-muted">Make it practical</p>
              </div>
              <ArrowRight aria-hidden="true" className="mx-auto size-4 rotate-90 text-muted sm:rotate-0" />
              <div className="rounded-control border border-border bg-surface p-4">
                <MessageCircle aria-hidden="true" className="mb-5 size-5 text-accent" />
                <p className="font-medium text-foreground">Refine</p>
                <p className="mt-1 text-sm text-muted">Use feedback</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-control border border-border bg-background p-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <p className="text-sm leading-6 text-muted">An illustrative view of the learning process. Your program and projects depend on your selected track.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ValueStrip() {
  const values = ["Practical Learning", "Real-World Projects", "Guided Experience"];
  return (
    <div className="border-b border-border bg-surface/40">
      <Container className="grid gap-0 py-2 sm:grid-cols-3">
        {values.map((value, index) => (
          <div key={value} className={`flex items-center justify-center gap-3 px-4 py-5 text-center text-base font-medium text-foreground ${index > 0 ? "sm:border-l sm:border-border" : ""}`}>
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {value}
          </div>
        ))}
      </Container>
    </div>
  );
}

export function WhySkillForgeSection() {
  return (
    <Section id="why-skillforge">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-accent">A DIFFERENT WAY TO LEARN</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">Move from watching to making.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-muted">
            <p>Videos can introduce an idea. But lasting confidence comes from trying it, getting stuck, and learning how to move forward.</p>
            <p>SkillForge brings structured learning together with practical projects, guidance and feedback. You learn by doing, with support as you develop your own way to solve problems.</p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <Card className="border-transparent bg-transparent p-0 shadow-none hover:border-transparent">
                <p className="text-base font-semibold text-muted">Passive learning</p>
                <p className="mt-2 text-base leading-7">Watch a lesson. Move on without testing the idea in practice.</p>
              </Card>
              <Card className="border-l-2 border-y-0 border-r-0 border-l-accent bg-transparent p-0 pl-5 shadow-none hover:border-l-accent hover:border-y-0 hover:border-r-0">
                <p className="text-base font-semibold text-foreground">Active learning</p>
                <p className="mt-2 text-base leading-7">Learn a concept, apply it to a project, then use feedback to improve.</p>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function ProgramsSection() {
  return (
    <Section id="programs" tone="surface">
      <Container>
        <SectionHeading
          eyebrow="PROGRAMS"
          title="Choose the support that fits your next step."
          description="Each program combines practical work and a weekly live session. Applications are reviewed individually to help find a suitable fit."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {programs.map((program) => (
            <Card key={program.name} className="flex h-full flex-col p-6 sm:p-7">
              <div>
                <p className="text-sm font-semibold tracking-[0.12em] text-accent">{program.name}</p>
                <p className="mt-5 text-3xl font-semibold tracking-tight text-foreground">{program.price}</p>
                <p className="mt-1 text-base text-muted">{program.billing}</p>
                <p className="mt-5 min-h-20 text-base leading-7 text-muted">{program.audience}</p>
                <ul className="mt-5 space-y-3 border-t border-border pt-5">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-base leading-6 text-foreground">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-auto border-t border-border pt-5 text-sm leading-6 text-muted">{program.extension}</p>
              <ButtonLink href="/apply" variant="outline" className="mt-5 w-full">
                Apply for this program <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-muted">Certificates are awarded only after program requirements are completed and the final evaluation is passed.</p>
        <div className="mt-9 flex justify-start">
          <ButtonLink href="/apply">Find Your Program <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

export function TracksSection() {
  return (
    <Section id="tracks">
      <Container>
        <SectionHeading eyebrow="LEARNING TRACKS" title="Build skills in a field that interests you." description="Explore a track, then tell us what you want to learn in your application." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map(({ name, slug, description, icon: Icon }) => (
            <Link key={slug} href={`/programs/${slug}`} className="group rounded-card border border-border bg-surface p-6 transition-colors duration-standard hover:border-accent/50 hover:bg-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <span className="mb-8 flex size-11 items-center justify-center rounded-control border border-border bg-background text-accent transition-colors group-hover:border-accent/40">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-xl font-semibold text-foreground">{name}</h3>
              <p className="mt-3 min-h-14 text-base leading-7 text-muted">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                Explore track <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="surface">
      <Container>
        <SectionHeading eyebrow="HOW IT WORKS" title="A considered start. A practical path forward." description="Every application is reviewed manually. Recommendations take your current knowledge, goals and support needs into account." />
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {processSteps.map((step, index) => (
            <li key={step.title} className="relative border-t border-border pt-5">
              <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-accent/40 text-sm font-semibold text-accent">0{index + 1}</span>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-accent">THE SKILLFORGE EXPERIENCE</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">Learn through a rhythm of practice and feedback.</h2>
            <p className="mt-5 text-lg leading-8 text-muted">Get a structure to follow, room to try things yourself, and guidance to help you keep moving.</p>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {experienceItems.map(({ title, description, icon: Icon }) => (
              <div key={title} className="border-t border-border py-5">
                <Icon aria-hidden="true" className="mb-5 size-5 text-accent" />
                <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-base leading-7 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-muted">WhatsApp Community and Google Classroom support communication and course activities; they complement the SkillForge learning experience.</p>
      </Container>
    </Section>
  );
}

export function ProjectLearningSection() {
  const examples = [
    { label: "Web", title: "A useful web experience", icon: PanelsTopLeft },
    { label: "Automation", title: "A workflow that saves steps", icon: Workflow },
    { label: "Design", title: "A clearer digital journey", icon: PenTool },
  ];
  return (
    <Section id="project-learning" tone="surface">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <SectionHeading eyebrow="PROJECT-BASED LEARNING" title="Make ideas tangible through practice." description="Projects give you a way to test what you are learning, explore tradeoffs and build work you can explain." className="mb-0" />
          <Badge className="mb-2">Illustrative examples</Badge>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {examples.map(({ label, title, icon: Icon }, index) => (
            <Card key={title} className="relative min-h-64 overflow-hidden p-0">
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div aria-hidden="true" className={`absolute ${index === 1 ? "right-[-2rem] top-[-2rem]" : "bottom-[-3rem] right-[-2rem]"} size-40 rounded-full border border-accent/20`} />
              <div className="relative flex h-full min-h-64 flex-col justify-between p-6">
                <span className="flex size-11 items-center justify-center rounded-control border border-border bg-background/80 text-accent"><Icon aria-hidden="true" className="size-5" /></span>
                <div>
                  <p className="text-sm font-medium text-muted">Example · {label}</p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{title}</h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">These are illustrative project types, not examples of completed student work.</p>
      </Container>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-10 border-y border-border py-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-accent">ABOUT SKILLFORGE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Built around learning by doing.</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-muted">SkillForge exists to help learners turn curiosity into practical ability through technology, development and guided project work.</p>
            <div className="mt-7 flex flex-col items-start gap-2 border-l-2 border-accent pl-5">
              <p className="text-sm font-medium text-muted">FOUNDER</p>
              <p className="text-xl font-semibold text-foreground">Imad Hassan</p>
              <a href="https://imad-portfolio-sigma.vercel.app/" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-2 text-base font-medium text-accent transition-colors hover:text-accent-hover">
                View portfolio <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" tone="surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <SectionHeading eyebrow="QUESTIONS" title="Good to know before you apply." description="A few details about programs, guidance and what to expect." className="mb-0" />
          <div className="divide-y divide-border border-y border-border">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-4 pr-8 text-base leading-7 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FinalCtaSection() {
  return (
    <Section id="apply-cta">
      <Container>
        <div className="relative overflow-hidden rounded-card border border-border bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute -right-16 -top-40 size-80 rounded-full bg-accent/10 blur-[90px]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-accent">YOUR NEXT STEP</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">Build skills you can put into practice.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">Tell us where you are starting from and what you hope to build. We’ll review your application and recommend a path to consider.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/apply" size="lg">Apply to SkillForge <ArrowRight aria-hidden="true" className="size-4" /></ButtonLink>
              <ButtonLink href="/programs" variant="outline" size="lg">Explore Programs</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
