"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { learningTracks } from "@/data/tracks";
import { programs } from "@/data/programs";
import {
  AvailabilityStep,
  GoalsStep,
  KnowledgeStep,
  PersonalStep,
  StepIntro,
  TrackStep,
} from "@/components/application/application-steps";
import { createInitialApplication, type ApplicationErrors, type ApplicationFormData } from "@/lib/application/types";
import { recommendProgram } from "@/lib/application/recommendation";
import { APPLICATION_STEP_COUNT, validateApplicationStep } from "@/lib/application/validation";
import { advanceApplicationStep, moveApplicationStep, updateApplicationAnswer } from "@/lib/application/workflow";

const stepNames = [
  "Personal",
  "Track",
  "Experience",
  "Goals",
  "Availability",
  "Recommendation",
  "Review",
];
const INITIAL_APPLICATION_JSON = JSON.stringify(createInitialApplication());
const applicationFieldSteps: Partial<Record<keyof ApplicationErrors, number>> = {
  fullName: 1,
  email: 1,
  whatsapp: 1,
  country: 1,
  city: 1,
  ageRange: 1,
  educationLevel: 1,
  track: 2,
  experienceLevel: 3,
  skillsKnown: 3,
  toolsUsed: 3,
  previousProjects: 3,
  currentKnowledge: 3,
  desiredOutcome: 4,
  learningPreference: 4,
  guidanceNeed: 4,
  expectations: 4,
  hoursPerWeek: 5,
  preferredSchedule: 5,
  acceptsWeeklyMeet: 5,
  accuracyConfirmed: 7,
  manualReviewUnderstood: 7,
};
const applicationFields = new Set(Object.keys(applicationFieldSteps));

function displayAnswer(value: string) {
  return value.trim() || "Not provided";
}

function humanizeChoice(value: string) {
  const readableChoices: Record<string, string> = {
    beginner: "Complete Beginner",
    basic: "Basic Knowledge",
    intermediate: "Intermediate",
    advanced: "Advanced",
    "structured-training": "Structured training and foundations",
    "guided-learning": "Guided learning with regular feedback",
    "practical-experience": "Practical internship-style experience",
    frequent: "Frequent guidance and check-ins",
    some: "Some guidance along the way",
    limited: "Limited guidance; can work independently",
  };
  return readableChoices[value] ?? displayAnswer(value);
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-t border-border py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-muted">{label}</dt>
      <dd className="min-w-0 break-words text-base leading-6 text-foreground">{value}</dd>
    </div>
  );
}

function ApplicationReview({
  form,
  recommendationName,
  errors,
  onEdit,
  onConfirmAccuracy,
  onConfirmReview,
}: {
  form: ApplicationFormData;
  recommendationName: string;
  errors: ApplicationErrors;
  onEdit: (step: number) => void;
  onConfirmAccuracy: (value: boolean) => void;
  onConfirmReview: (value: boolean) => void;
}) {
  const trackTitle = learningTracks.find((track) => track.slug === form.track)?.title ?? "Not selected";

  return (
    <div className="space-y-6">
      <div className="rounded-control border border-border bg-surface/60 p-4 text-sm leading-6 text-muted">
        Check your answers below. Use any Edit button to return directly to that step.
      </div>

      <ReviewGroup title="Personal information" onEdit={() => onEdit(1)}>
        <ReviewRow label="Full name" value={displayAnswer(form.personal.fullName)} />
        <ReviewRow label="Email" value={displayAnswer(form.personal.email)} />
        <ReviewRow label="WhatsApp" value={displayAnswer(form.personal.whatsapp)} />
        <ReviewRow label="Country / city" value={`${displayAnswer(form.personal.country)} · ${displayAnswer(form.personal.city)}`} />
        <ReviewRow label="Age range" value={displayAnswer(form.personal.ageRange)} />
        <ReviewRow label="Education" value={displayAnswer(form.personal.educationLevel)} />
      </ReviewGroup>

      <ReviewGroup title="Learning track" onEdit={() => onEdit(2)}>
        <ReviewRow label="Selected track" value={trackTitle} />
      </ReviewGroup>

      <ReviewGroup title="Knowledge and experience" onEdit={() => onEdit(3)}>
        <ReviewRow label="Experience level" value={humanizeChoice(form.knowledge.experienceLevel)} />
        <ReviewRow label="Known skills" value={displayAnswer(form.knowledge.skillsKnown)} />
        <ReviewRow label="Tools used" value={displayAnswer(form.knowledge.toolsUsed)} />
        <ReviewRow label="Projects / experience" value={displayAnswer(form.knowledge.previousProjects)} />
        <ReviewRow label="Current knowledge" value={displayAnswer(form.knowledge.currentKnowledge)} />
      </ReviewGroup>

      <ReviewGroup title="Learning goals" onEdit={() => onEdit(4)}>
        <ReviewRow label="Desired outcome" value={displayAnswer(form.goals.desiredOutcome)} />
        <ReviewRow label="Learning preference" value={humanizeChoice(form.goals.learningPreference)} />
        <ReviewRow label="Mentor guidance" value={humanizeChoice(form.goals.guidanceNeed)} />
        <ReviewRow label="Expectations" value={displayAnswer(form.goals.expectations)} />
      </ReviewGroup>

      <ReviewGroup title="Availability" onEdit={() => onEdit(5)}>
        <ReviewRow label="Hours per week" value={displayAnswer(form.availability.hoursPerWeek)} />
        <ReviewRow label="Preferred schedule" value={displayAnswer(form.availability.preferredSchedule)} />
        <ReviewRow label="Weekly Google Meet" value={form.availability.acceptsWeeklyMeet ? "Understood" : "Not confirmed"} />
      </ReviewGroup>

      <ReviewGroup title="Program suggestion" onEdit={() => onEdit(6)}>
        <ReviewRow label="Suggested program" value={recommendationName} />
        <p className="pt-3 text-sm leading-6 text-muted">This suggestion is not an admission decision. SkillForge will review the application manually.</p>
      </ReviewGroup>

      <div className="space-y-4 border-t border-border pt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--color-accent)]" checked={form.accuracyConfirmed} onChange={(event) => onConfirmAccuracy(event.target.checked)} aria-required="true" aria-invalid={Boolean(errors.accuracyConfirmed)} aria-describedby={errors.accuracyConfirmed ? "accuracyConfirmed-error" : undefined} />
          <span className="text-base leading-7 text-foreground">I confirm the information I provided is accurate to the best of my knowledge.<span aria-hidden="true" className="ml-1 text-accent">*</span></span>
        </label>
        {errors.accuracyConfirmed && <p id="accuracyConfirmed-error" role="alert" className="pl-8 text-sm font-medium text-accent">{errors.accuracyConfirmed}</p>}

        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--color-accent)]" checked={form.manualReviewUnderstood} onChange={(event) => onConfirmReview(event.target.checked)} aria-required="true" aria-invalid={Boolean(errors.manualReviewUnderstood)} aria-describedby={errors.manualReviewUnderstood ? "manualReviewUnderstood-error" : undefined} />
          <span className="text-base leading-7 text-foreground">I understand applications are reviewed manually and that submitting an application does not guarantee selection.<span aria-hidden="true" className="ml-1 text-accent">*</span></span>
        </label>
        {errors.manualReviewUnderstood && <p id="manualReviewUnderstood-error" role="alert" className="pl-8 text-sm font-medium text-accent">{errors.manualReviewUnderstood}</p>}
      </div>

    </div>
  );
}

function ReviewGroup({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card border border-border bg-background px-4 py-2 sm:px-5">
      <div className="flex items-center justify-between gap-4 py-3">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <button type="button" onClick={onEdit} className="min-h-10 rounded-control px-3 text-sm font-semibold text-accent transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Edit</button>
      </div>
      <dl className="pb-2">{children}</dl>
    </section>
  );
}

function RecommendationStep({
  form,
}: {
  form: ApplicationFormData;
}) {
  const trackTitle = learningTracks.find((track) => track.slug === form.track)?.title ?? "your selected track";
  const recommendation = recommendProgram(form, programs, trackTitle);

  return (
    <div className="space-y-7">
      <Card className="border-accent/40 p-6 shadow-none sm:p-8">
        <Badge tone="accent">Suggested based on your answers</Badge>
        <h3 className="mt-4 text-2xl font-semibold text-foreground">{recommendation.program.name}</h3>
        <p className="mt-2 text-lg text-muted">{recommendation.program.duration} · {recommendation.program.price} {recommendation.program.billing}</p>
        <p className="mt-4 text-base leading-7 text-muted">{recommendation.program.overview}</p>
        <p className="mt-3 text-base leading-7 text-muted"><span className="font-semibold text-foreground">Support level:</span> {recommendation.program.guidance}</p>
        {recommendation.program.total && <p className="mt-2 text-base text-muted">{recommendation.program.total}</p>}
        <ul className="mt-5 space-y-2">
          {recommendation.reasons.map((reason) => <li key={reason} className="flex gap-3 text-sm leading-6 text-foreground"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />{reason}</li>)}
        </ul>
      </Card>

      <section aria-labelledby="all-program-options-heading">
        <h3 id="all-program-options-heading" className="text-xl font-semibold text-foreground">Compare all program options</h3>
        <p className="mt-2 text-sm leading-6 text-muted">The suggestion does not limit your choices. Rule-match points are a guidance aid only, not an admission score or ranking of you as an applicant.</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {programs.map((program) => {
            const score = recommendation.scores[program.slug];
            const isSuggested = program.slug === recommendation.program.slug;
            return (
              <Card key={program.slug} className={`p-5 shadow-none ${isSuggested ? "border-accent/50" : ""}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-semibold text-foreground">{program.name}</h4>
                  {isSuggested && <Badge tone="accent">Suggested</Badge>}
                </div>
                <p className="mt-4 text-xl font-semibold text-foreground">{program.price}</p>
                <p className="text-sm text-muted">{program.billing} · {program.duration}</p>
                {program.total && <p className="mt-1 text-sm text-muted">{program.total}</p>}
                <p className="mt-4 text-sm leading-6 text-muted">{program.suitableFor}</p>
                <p className="mt-3 border-t border-border pt-3 text-sm leading-6 text-muted">{program.training}</p>
                <p className="mt-2 text-sm leading-6 text-muted"><span className="font-medium text-foreground">Guidance:</span> {program.guidance}</p>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted">{Number.isFinite(score) ? `${score} rule-match points` : "Not suggested for these inputs"}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <details className="rounded-control border border-border bg-background p-4">
        <summary className="cursor-pointer text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">How the deterministic recommendation works</summary>
        <div className="mt-4 space-y-3 text-sm leading-6 text-muted">
          <p>Experience sets a starting fit: Beginner favors Academy; Basic favors Guided; Intermediate and Advanced favor Intern.</p>
          <p>Up to two skills and two tools add one point each to Intern and Guided. Project experience adds two points to Intern and Guided for non-beginners, or two to Guided and one to Academy for beginners.</p>
          <p>Structured-training preference adds four to Academy and one to Guided. Guided-learning adds four to Guided and one to Academy. Practical-experience adds three to Intern and two to Guided.</p>
          <p>Frequent guidance adds five to Guided and two to Academy, and subtracts two from Intern. Some guidance adds three to Guided and one to Academy. Limited guidance adds four to Intern and one to Guided.</p>
          <p>Goals mentioning foundations, beginner learning, starting from basics, or structure add two to Academy. Goals mentioning feedback, mentors, guided learning, check-ins, or support add two to Guided. Goals mentioning independent work, portfolio, practical projects, or internship add one to Guided and, for non-beginners, one to Intern.</p>
          <p>Intern is only considered when the applicant is not a beginner, has limited-guidance preference, and has described some knowledge or practice. Ties are resolved in this order: Guided, Academy, Intern. Track selection provides context; all answers remain subject to manual review.</p>
        </div>
      </details>

      <p className="text-sm leading-6 text-muted">This is an informational suggestion only. It is not an admission decision, and applicants are not automatically rejected by this tool.</p>
    </div>
  );
}

export function ApplicationWizard() {
  const [form, setForm] = useState<ApplicationFormData>(() => createInitialApplication());
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [reviewComplete, setReviewComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const submittingRef = useRef(false);

  const trackTitle = learningTracks.find((track) => track.slug === form.track)?.title ?? "";
  const recommendation = useMemo(
    () => form.track && form.knowledge.experienceLevel
      ? recommendProgram(form, programs, trackTitle || "your selected track")
      : null,
    [form, trackTitle],
  );
  const hasUnsavedAnswers = JSON.stringify(form) !== INITIAL_APPLICATION_JSON;

  useEffect(() => {
    if (!hasUnsavedAnswers || reviewComplete) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [hasUnsavedAnswers, reviewComplete]);

  useEffect(() => {
    const target = document.querySelector<HTMLElement>("[data-step-heading]");
    target?.focus();
  }, [step, reviewComplete]);

  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    const target = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?? (step === 2 ? document.querySelector<HTMLElement>('input[name="learningTrack"]') : null);
    target?.focus();
  }, [errors, step]);

  function clearError(field: keyof ApplicationErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function updatePersonal<Key extends keyof ApplicationFormData["personal"]>(key: Key, value: ApplicationFormData["personal"][Key]) {
    setForm((current) => updateApplicationAnswer(current, "personal", key, value));
    clearError(key);
  }

  function updateKnowledge<Key extends keyof ApplicationFormData["knowledge"]>(key: Key, value: ApplicationFormData["knowledge"][Key]) {
    setForm((current) => updateApplicationAnswer(current, "knowledge", key, value));
    clearError(key);
  }

  function updateGoals<Key extends keyof ApplicationFormData["goals"]>(key: Key, value: ApplicationFormData["goals"][Key]) {
    setForm((current) => updateApplicationAnswer(current, "goals", key, value));
    clearError(key);
  }

  function updateAvailability<Key extends keyof ApplicationFormData["availability"]>(key: Key, value: ApplicationFormData["availability"][Key]) {
    setForm((current) => updateApplicationAnswer(current, "availability", key, value));
    clearError(key);
  }

  function goToStep(nextStep: number) {
    setErrors({});
    setStep(moveApplicationStep(nextStep));
    setReviewComplete(false);
  }

  async function submitApplication() {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      const responseBody = typeof result === "object" && result !== null ? result as Record<string, unknown> : {};
      if (!response.ok || typeof responseBody.applicationId !== "string") {
        setSubmissionError(typeof responseBody.error === "string" ? responseBody.error : "We could not receive your application right now. Please try again.");

        const responseErrors = typeof responseBody.fieldErrors === "object" && responseBody.fieldErrors !== null
          ? responseBody.fieldErrors as Record<string, unknown>
          : {};
        const nextErrors: ApplicationErrors = {};
        for (const [field, message] of Object.entries(responseErrors)) {
          if (applicationFields.has(field) && typeof message === "string") {
            nextErrors[field as keyof ApplicationErrors] = message;
          }
        }
        setErrors(nextErrors);
        const firstInvalidField = Object.keys(nextErrors)[0] as keyof ApplicationErrors | undefined;
        if (firstInvalidField) {
          setStep(applicationFieldSteps[firstInvalidField] ?? 7);
        }
        return;
      }

      setApplicationId(responseBody.applicationId);
      setReviewComplete(true);
    } catch {
      setSubmissionError("We could not reach SkillForge to receive your application. Your answers are still here; please try again.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  function advance() {
    const nextErrors = validateApplicationStep(step, form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (step === APPLICATION_STEP_COUNT) {
      void submitApplication();
      return;
    }
    setStep((current) => advanceApplicationStep(current, true));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    advance();
  }

  if (reviewComplete) {
    return (
      <ApplicationPageFrame>
        <Card className="mx-auto max-w-2xl p-7 text-center sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent"><ShieldCheck aria-hidden="true" className="size-7" /></span>
          <p className="mt-6 text-sm font-semibold tracking-[0.16em] text-accent">APPLICATION RECEIVED</p>
          <h1 tabIndex={-1} data-step-heading className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Your application is in review.</h1>
          <p className="mt-4 text-lg leading-8 text-muted">The SkillForge team will review your application manually. This confirmation does not mean you have been selected.</p>
          <div className="mt-7 rounded-card border border-border bg-background p-5">
            <p className="text-sm font-medium text-muted">Application ID</p>
            <p className="mt-1 break-all font-mono text-xl font-semibold tracking-wide text-foreground" aria-label={`Application ID ${applicationId}`}>{applicationId}</p>
            <p className="mt-2 text-sm text-muted">Keep this reference for your records.</p>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" variant="outline">Return to SkillForge</ButtonLink>
          </div>
        </Card>
      </ApplicationPageFrame>
    );
  }

  const stepDescriptions = [
    "Tell us a little about yourself.",
    "Choose one area you want to explore.",
    "Share what you already know and have tried.",
    "Describe the kind of progress and support you want.",
    "Help us understand the time you can set aside.",
    "See a transparent, rule-based program suggestion.",
    "Review your answers and confirm your understanding.",
  ];

  return (
    <ApplicationPageFrame>
      <div className="mx-auto max-w-4xl">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-accent">SKILLFORGE ADMISSIONS</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">SkillForge application</h1>
          </div>
          <p className="text-sm text-muted">Your application will be reviewed manually.</p>
        </div>

        <div className="mb-5 rounded-card border border-border bg-surface/50 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-foreground">Step {step} of {APPLICATION_STEP_COUNT}: {stepNames[step - 1]}</p>
            <p className="text-sm text-muted">{Math.round((step / APPLICATION_STEP_COUNT) * 100)}%</p>
          </div>
          <div role="progressbar" aria-label="Application progress" aria-valuemin={1} aria-valuemax={APPLICATION_STEP_COUNT} aria-valuenow={step} aria-valuetext={`Step ${step} of ${APPLICATION_STEP_COUNT}: ${stepNames[step - 1]}`} className="mt-3 h-2 overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(step / APPLICATION_STEP_COUNT) * 100}%` }} />
          </div>
          <ol className="mt-4 grid grid-cols-7 gap-1" aria-label="Application steps">
            {stepNames.map((name, index) => (
              <li key={name} aria-current={step === index + 1 ? "step" : undefined} className="min-w-0 text-center">
                <span className={`mx-auto flex size-7 items-center justify-center rounded-full border text-xs font-semibold ${step === index + 1 ? "border-accent bg-accent text-white" : step > index + 1 ? "border-accent/50 text-accent" : "border-border text-muted"}`}>{step > index + 1 ? <Check aria-hidden="true" className="size-3.5" /> : index + 1}</span>
                <span className={`mt-1 hidden truncate text-[11px] sm:block ${step === index + 1 ? "font-medium text-foreground" : "text-muted"}`}>{name}</span>
              </li>
            ))}
          </ol>
        </div>

        <Card className="p-5 sm:p-8 lg:p-10">
          {submissionError && <p role="alert" className="mb-6 rounded-control border border-accent/40 bg-accent/5 p-4 text-sm leading-6 text-foreground">{submissionError}</p>}
          <form noValidate onSubmit={handleSubmit}>
            <fieldset disabled={isSubmitting} aria-busy={isSubmitting} className="m-0 min-w-0 border-0 p-0">
            {step === 1 && <><StepIntro title="Personal information" description={stepDescriptions[0]} /><PersonalStep value={form.personal} errors={errors} update={updatePersonal} /></>}
            {step === 2 && <><StepIntro title="Choose your learning track" description={stepDescriptions[1]} /><TrackStep value={form.track} error={errors.track} update={(value) => { setForm((current) => ({ ...current, track: value })); clearError("track"); }} /></>}
            {step === 3 && <><StepIntro title="Your current knowledge and experience" description={stepDescriptions[2]} /><KnowledgeStep value={form.knowledge} errors={errors} trackTitle={trackTitle} update={updateKnowledge} /></>}
            {step === 4 && <><StepIntro title="Your learning goals" description={stepDescriptions[3]} /><GoalsStep value={form.goals} errors={errors} update={updateGoals} /></>}
            {step === 5 && <><StepIntro title="Availability" description={stepDescriptions[4]} /><AvailabilityStep value={form.availability} errors={errors} update={updateAvailability} /></>}
            {step === 6 && <><StepIntro title="A transparent program suggestion" description={stepDescriptions[5]} />{recommendation && <RecommendationStep form={form} />}</>}
            {step === 7 && <><StepIntro title="Review your application answers" description={stepDescriptions[6]} /><ApplicationReview form={form} recommendationName={recommendation?.program.name ?? "Not available"} errors={errors} onEdit={goToStep} onConfirmAccuracy={(value) => { setForm((current) => ({ ...current, accuracyConfirmed: value })); clearError("accuracyConfirmed"); }} onConfirmReview={(value) => { setForm((current) => ({ ...current, manualReviewUnderstood: value })); clearError("manualReviewUnderstood"); }} /></>}

            <div className="mt-9 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button type="button" variant="outline" onClick={() => goToStep(step - 1)} disabled={step === 1 || isSubmitting} className="w-full sm:w-auto">
                <ArrowLeft aria-hidden="true" className="size-4" /> Back
              </Button>
              <p className="text-center text-xs leading-5 text-muted sm:max-w-xs">Application information is sent to SkillForge for manual review.</p>
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Sending application…</> : step === APPLICATION_STEP_COUNT ? "Submit application" : step === 6 ? "Continue to review" : "Continue"}
                {!isSubmitting && step < APPLICATION_STEP_COUNT && <ArrowRight aria-hidden="true" className="size-4" />}
              </Button>
            </div>
            </fieldset>
          </form>
        </Card>
      </div>
    </ApplicationPageFrame>
  );
}

function ApplicationPageFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-background py-7 sm:py-10">
      <Container>
        <header className="mx-auto mb-8 flex max-w-4xl flex-col gap-2 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold tracking-[0.14em] text-foreground">SKILLFORGE</p>
            <p className="text-sm text-muted">Learn. Build. Experience.</p>
          </div>
          <p className="text-sm text-muted">Applications are reviewed manually.</p>
        </header>
        {children}
        <footer className="mx-auto mt-8 max-w-4xl border-t border-border pt-5 text-center text-xs leading-5 text-muted">
          SkillForge applications are reviewed manually. Submitting an application does not guarantee selection.
        </footer>
      </Container>
    </main>
  );
}
