import { BarChart3, Bot, Code2, PanelsTopLeft, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { learningTracks, type TrackIcon } from "@/data/tracks";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FormField, controlDescriptionId } from "@/components/application/form-field";
import type {
  ApplicationErrors,
  AvailabilityInformation,
  GuidanceNeed,
  KnowledgeAndExperience,
  LearningGoals,
  LearningPreference,
  PersonalInformation,
} from "@/lib/application/types";
import type { TrackSlug } from "@/data/tracks";

const trackIcons: Record<TrackIcon, LucideIcon> = {
  code: Code2,
  data: BarChart3,
  automation: Workflow,
  design: PanelsTopLeft,
  marketing: Bot,
};

type StepIntroProps = { title: string; description: string };

export function StepIntro({ title, description }: StepIntroProps) {
  return (
    <div className="mb-8">
      <h2 tabIndex={-1} data-step-heading className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      <p className="mt-2 text-base leading-7 text-muted">{description}</p>
    </div>
  );
}

type PersonalStepProps = {
  value: PersonalInformation;
  errors: ApplicationErrors;
  update: <Key extends keyof PersonalInformation>(key: Key, value: PersonalInformation[Key]) => void;
};

export function PersonalStep({ value, errors, update }: PersonalStepProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <FormField id="fullName" label="Full name" error={errors.fullName} required>
          <Input id="fullName" autoComplete="name" value={value.fullName} onChange={(event) => update("fullName", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.fullName)} aria-describedby={controlDescriptionId("fullName", errors.fullName)} />
        </FormField>
      </div>
      <FormField id="email" label="Email address" error={errors.email} required>
        <Input id="email" type="email" autoComplete="email" value={value.email} onChange={(event) => update("email", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={controlDescriptionId("email", errors.email)} />
      </FormField>
      <FormField id="whatsapp" label="WhatsApp number" hint="Include your country code if you can." error={errors.whatsapp} required>
        <Input id="whatsapp" type="tel" autoComplete="tel" placeholder="+92 300 1234567" value={value.whatsapp} onChange={(event) => update("whatsapp", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={controlDescriptionId("whatsapp", errors.whatsapp, "Include your country code if you can.")} />
      </FormField>
      <FormField id="country" label="Country" error={errors.country} required>
        <Input id="country" autoComplete="country-name" value={value.country} onChange={(event) => update("country", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.country)} aria-describedby={controlDescriptionId("country", errors.country)} />
      </FormField>
      <FormField id="city" label="City" error={errors.city} required>
        <Input id="city" autoComplete="address-level2" value={value.city} onChange={(event) => update("city", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.city)} aria-describedby={controlDescriptionId("city", errors.city)} />
      </FormField>
      <FormField id="ageRange" label="Age range" error={errors.ageRange} required>
        <Select id="ageRange" value={value.ageRange} onChange={(event) => update("ageRange", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.ageRange)} aria-describedby={controlDescriptionId("ageRange", errors.ageRange)}>
          <option value="">Choose an age range</option>
          {["Under 18", "18–24", "25–34", "35–44", "45+", "Prefer not to say"].map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      </FormField>
      <FormField id="educationLevel" label="Education level" error={errors.educationLevel} required>
        <Select id="educationLevel" value={value.educationLevel} onChange={(event) => update("educationLevel", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.educationLevel)} aria-describedby={controlDescriptionId("educationLevel", errors.educationLevel)}>
          <option value="">Choose an education level</option>
          {["Secondary school", "Higher secondary", "Diploma or technical qualification", "Undergraduate", "Graduate", "Postgraduate", "Other", "Prefer not to say"].map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      </FormField>
    </div>
  );
}

type TrackStepProps = {
  value: TrackSlug | "";
  error?: string;
  update: (value: TrackSlug) => void;
};

export function TrackStep({ value, error, update }: TrackStepProps) {
  return (
    <fieldset aria-describedby={error ? "track-error" : undefined}>
      <legend className="mb-4 text-base font-medium text-foreground">Choose one learning track<span className="ml-1 text-accent" aria-hidden="true">*</span></legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {learningTracks.map((track) => {
          const Icon = trackIcons[track.icon];
          const selected = value === track.slug;
          return (
            <label key={track.slug} className={`cursor-pointer rounded-card border p-5 transition-colors focus-within:ring-2 focus-within:ring-accent ${selected ? "border-accent bg-accent/5" : "border-border bg-background hover:border-white/20"}`}>
              <input type="radio" name="learningTrack" value={track.slug} checked={selected} onChange={() => update(track.slug)} aria-describedby={error ? "track-error" : undefined} className="sr-only" />
              <span className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-control border border-border bg-surface text-accent"><Icon aria-hidden="true" className="size-5" /></span>
                <span>
                  <span className="block font-semibold text-foreground">{track.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{track.introduction}</span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {error && <p id="track-error" role="alert" className="mt-3 text-sm font-medium text-accent">{error}</p>}
    </fieldset>
  );
}

type KnowledgeStepProps = {
  value: KnowledgeAndExperience;
  errors: ApplicationErrors;
  trackTitle: string;
  update: <Key extends keyof KnowledgeAndExperience>(key: Key, value: KnowledgeAndExperience[Key]) => void;
};

export function KnowledgeStep({ value, errors, trackTitle, update }: KnowledgeStepProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-control border border-border bg-surface/50 px-4 py-3 text-sm text-muted">Your answers will be considered in the context of your selected track: <span className="font-semibold text-foreground">{trackTitle}</span>.</div>
      <FormField id="experienceLevel" label="Current experience level" error={errors.experienceLevel} required>
        <Select id="experienceLevel" value={value.experienceLevel} onChange={(event) => update("experienceLevel", event.target.value as KnowledgeAndExperience["experienceLevel"])} aria-required="true" aria-invalid={Boolean(errors.experienceLevel)} aria-describedby={controlDescriptionId("experienceLevel", errors.experienceLevel)}>
          <option value="">Choose your current level</option>
          <option value="beginner">Complete Beginner</option>
          <option value="basic">Basic Knowledge</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </Select>
      </FormField>
      <FormField id="skillsKnown" label="Skills you already know" hint="Optional. Separate multiple skills with commas or new lines.">
        <Textarea id="skillsKnown" rows={3} value={value.skillsKnown} onChange={(event) => update("skillsKnown", event.target.value)} placeholder="For example: HTML, writing, Python basics" aria-describedby="skillsKnown-hint" />
      </FormField>
      <FormField id="toolsUsed" label="Tools and technologies you have used" hint="Optional. Include tools relevant to your selected track where possible.">
        <Textarea id="toolsUsed" rows={3} value={value.toolsUsed} onChange={(event) => update("toolsUsed", event.target.value)} placeholder="For example: Figma, GitHub, spreadsheets" aria-describedby="toolsUsed-hint" />
      </FormField>
      <FormField id="previousProjects" label="Previous projects or practical experience" hint="Optional. Class, personal, volunteer, and work examples are all useful context.">
        <Textarea id="previousProjects" rows={3} value={value.previousProjects} onChange={(event) => update("previousProjects", event.target.value)} placeholder="What did you work on and what was your part?" aria-describedby="previousProjects-hint" />
      </FormField>
      <FormField id="currentKnowledge" label="Describe your current knowledge" hint="A short, honest summary helps us understand where you are starting.">
        <Textarea id="currentKnowledge" rows={4} value={value.currentKnowledge} onChange={(event) => update("currentKnowledge", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.currentKnowledge)} aria-describedby={controlDescriptionId("currentKnowledge", errors.currentKnowledge, "A short, honest summary helps us understand where you are starting.")} />
      </FormField>
    </div>
  );
}

type GoalsStepProps = {
  value: LearningGoals;
  errors: ApplicationErrors;
  update: <Key extends keyof LearningGoals>(key: Key, value: LearningGoals[Key]) => void;
};

export function GoalsStep({ value, errors, update }: GoalsStepProps) {
  return (
    <div className="space-y-5">
      <FormField id="desiredOutcome" label="What do you want to achieve through SkillForge?" error={errors.desiredOutcome} required>
        <Textarea id="desiredOutcome" rows={4} value={value.desiredOutcome} onChange={(event) => update("desiredOutcome", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.desiredOutcome)} aria-describedby={controlDescriptionId("desiredOutcome", errors.desiredOutcome)} />
      </FormField>
      <FormField id="learningPreference" label="What kind of learning experience do you mainly need?" error={errors.learningPreference} required>
        <Select id="learningPreference" value={value.learningPreference} onChange={(event) => update("learningPreference", event.target.value as LearningPreference | "")} aria-required="true" aria-invalid={Boolean(errors.learningPreference)} aria-describedby={controlDescriptionId("learningPreference", errors.learningPreference)}>
          <option value="">Choose a learning style</option>
          <option value="structured-training">Structured training and foundations</option>
          <option value="guided-learning">Guided learning with regular feedback</option>
          <option value="practical-experience">Practical internship-style experience</option>
        </Select>
      </FormField>
      <FormField id="guidanceNeed" label="How much mentor guidance do you think you need?" error={errors.guidanceNeed} required>
        <Select id="guidanceNeed" value={value.guidanceNeed} onChange={(event) => update("guidanceNeed", event.target.value as GuidanceNeed | "")} aria-required="true" aria-invalid={Boolean(errors.guidanceNeed)} aria-describedby={controlDescriptionId("guidanceNeed", errors.guidanceNeed)}>
          <option value="">Choose a guidance level</option>
          <option value="frequent">Frequent guidance and check-ins</option>
          <option value="some">Some guidance along the way</option>
          <option value="limited">Limited guidance; I can work independently</option>
        </Select>
      </FormField>
      <FormField id="expectations" label="What are your expectations from the program?" error={errors.expectations} required>
        <Textarea id="expectations" rows={4} value={value.expectations} onChange={(event) => update("expectations", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.expectations)} aria-describedby={controlDescriptionId("expectations", errors.expectations)} />
      </FormField>
    </div>
  );
}

type AvailabilityStepProps = {
  value: AvailabilityInformation;
  errors: ApplicationErrors;
  update: <Key extends keyof AvailabilityInformation>(key: Key, value: AvailabilityInformation[Key]) => void;
};

export function AvailabilityStep({ value, errors, update }: AvailabilityStepProps) {
  return (
    <div className="space-y-6">
      <FormField id="hoursPerWeek" label="How many hours can you make available each week?" error={errors.hoursPerWeek} required>
        <Select id="hoursPerWeek" value={value.hoursPerWeek} onChange={(event) => update("hoursPerWeek", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.hoursPerWeek)} aria-describedby={controlDescriptionId("hoursPerWeek", errors.hoursPerWeek)}>
          <option value="">Choose a weekly time range</option>
          {["1–3 hours", "4–6 hours", "7–10 hours", "11–15 hours", "16+ hours"].map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      </FormField>
      <FormField id="preferredSchedule" label="Preferred learning schedule" error={errors.preferredSchedule} required>
        <Select id="preferredSchedule" value={value.preferredSchedule} onChange={(event) => update("preferredSchedule", event.target.value)} aria-required="true" aria-invalid={Boolean(errors.preferredSchedule)} aria-describedby={controlDescriptionId("preferredSchedule", errors.preferredSchedule)}>
          <option value="">Choose a schedule preference</option>
          {["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends", "Flexible", "Not sure yet"].map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      </FormField>
      <div className="rounded-card border border-border bg-surface p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--color-accent)]" checked={value.acceptsWeeklyMeet} onChange={(event) => update("acceptsWeeklyMeet", event.target.checked)} aria-required="true" aria-invalid={Boolean(errors.acceptsWeeklyMeet)} aria-describedby={errors.acceptsWeeklyMeet ? "acceptsWeeklyMeet-error" : undefined} />
          <span className="text-base leading-7 text-foreground">I understand weekly live Google Meet sessions are part of all SkillForge programs.</span>
        </label>
        {errors.acceptsWeeklyMeet && <p id="acceptsWeeklyMeet-error" role="alert" className="mt-3 text-sm font-medium text-accent">{errors.acceptsWeeklyMeet}</p>}
      </div>
    </div>
  );
}
