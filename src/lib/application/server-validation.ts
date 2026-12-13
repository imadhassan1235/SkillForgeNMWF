import type { ApplicationErrors, ApplicationFormData, ExperienceLevel, GuidanceNeed, LearningPreference } from "./types.ts";
import type { TrackSlug } from "../../data/tracks.ts";
import { createInitialApplication } from "./types.ts";
import { learningTracks } from "../../data/tracks.ts";
import { validateApplicationStep } from "./validation.ts";

const allowedRootKeys = ["personal", "track", "knowledge", "goals", "availability", "accuracyConfirmed", "manualReviewUnderstood"];
const sectionKeys = {
  personal: ["fullName", "email", "whatsapp", "country", "city", "ageRange", "educationLevel"],
  knowledge: ["experienceLevel", "skillsKnown", "toolsUsed", "previousProjects", "currentKnowledge"],
  goals: ["desiredOutcome", "learningPreference", "guidanceNeed", "expectations"],
  availability: ["hoursPerWeek", "preferredSchedule", "acceptsWeeklyMeet"],
} as const;

const limits: Partial<Record<keyof ApplicationErrors, number>> = {
  fullName: 120,
  email: 254,
  whatsapp: 32,
  country: 100,
  city: 100,
  ageRange: 32,
  educationLevel: 100,
  skillsKnown: 4_000,
  toolsUsed: 4_000,
  previousProjects: 4_000,
  currentKnowledge: 4_000,
  desiredOutcome: 4_000,
  expectations: 4_000,
  hoursPerWeek: 24,
  preferredSchedule: 40,
};

const ageRanges = ["Under 18", "18–24", "25–34", "35–44", "45+", "Prefer not to say"] as const;
const educationLevels = ["Secondary school", "Higher secondary", "Diploma or technical qualification", "Undergraduate", "Graduate", "Postgraduate", "Other", "Prefer not to say"] as const;
const experienceLevels = ["beginner", "basic", "intermediate", "advanced"] as const;
const learningPreferences = ["structured-training", "guided-learning", "practical-experience"] as const;
const guidanceNeeds = ["frequent", "some", "limited"] as const;
const hoursPerWeek = ["1–3 hours", "4–6 hours", "7–10 hours", "11–15 hours", "16+ hours"] as const;
const schedules = ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends", "Flexible", "Not sure yet"] as const;

export type ValidatedApplicationFormData = Omit<ApplicationFormData, "track" | "knowledge" | "goals"> & {
  track: TrackSlug;
  knowledge: Omit<ApplicationFormData["knowledge"], "experienceLevel"> & { experienceLevel: ExperienceLevel };
  goals: Omit<ApplicationFormData["goals"], "learningPreference" | "guidanceNeed"> & {
    learningPreference: LearningPreference;
    guidanceNeed: GuidanceNeed;
  };
};

export type ParsedApplicationSubmission =
  | { ok: true; form: ValidatedApplicationFormData }
  | { ok: false; error: string; fieldErrors: ApplicationErrors };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function containsOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]) {
  return Object.keys(value).every((key) => allowed.includes(key));
}

function setUnexpectedValueError(errors: ApplicationErrors, field: keyof ApplicationErrors, message: string) {
  if (!errors[field]) errors[field] = message;
}

function readString(
  section: Record<string, unknown> | undefined,
  key: string,
  field: keyof ApplicationErrors,
  errors: ApplicationErrors,
): string {
  const value = section?.[key];
  if (value === undefined) return "";
  if (typeof value !== "string") {
    setUnexpectedValueError(errors, field, "Enter a valid text value.");
    return "";
  }

  const normalized = value.trim();
  const maxLength = limits[field];
  if (maxLength && normalized.length > maxLength) {
    setUnexpectedValueError(errors, field, `Keep this answer to ${maxLength} characters or fewer.`);
    return normalized.slice(0, maxLength);
  }
  return normalized;
}

function validateChoice<T extends string>(
  value: string,
  options: readonly T[],
  field: keyof ApplicationErrors,
  errors: ApplicationErrors,
  label: string,
): T | "" {
  if (value === "") return "";
  if (options.includes(value as T)) return value as T;
  setUnexpectedValueError(errors, field, `Choose a valid ${label}.`);
  return "";
}

export function parseApplicationSubmission(payload: unknown): ParsedApplicationSubmission {
  if (!isRecord(payload)) {
    return { ok: false, error: "Enter your application details and try again.", fieldErrors: {} };
  }

  if (!containsOnlyKeys(payload, allowedRootKeys)) {
    return { ok: false, error: "The application contains unsupported fields. Review your answers and try again.", fieldErrors: {} };
  }

  const errors: ApplicationErrors = {};
  const form = createInitialApplication();
  const personal = isRecord(payload.personal) ? payload.personal : undefined;
  const knowledge = isRecord(payload.knowledge) ? payload.knowledge : undefined;
  const goals = isRecord(payload.goals) ? payload.goals : undefined;
  const availability = isRecord(payload.availability) ? payload.availability : undefined;

  if (personal && !containsOnlyKeys(personal, sectionKeys.personal)) {
    return { ok: false, error: "The application contains unsupported fields. Review your answers and try again.", fieldErrors: {} };
  }
  if (knowledge && !containsOnlyKeys(knowledge, sectionKeys.knowledge)) {
    return { ok: false, error: "The application contains unsupported fields. Review your answers and try again.", fieldErrors: {} };
  }
  if (goals && !containsOnlyKeys(goals, sectionKeys.goals)) {
    return { ok: false, error: "The application contains unsupported fields. Review your answers and try again.", fieldErrors: {} };
  }
  if (availability && !containsOnlyKeys(availability, sectionKeys.availability)) {
    return { ok: false, error: "The application contains unsupported fields. Review your answers and try again.", fieldErrors: {} };
  }

  if (payload.personal !== undefined && !personal) errors.fullName = "Enter valid personal information.";
  if (payload.knowledge !== undefined && !knowledge) errors.experienceLevel = "Enter valid experience information.";
  if (payload.goals !== undefined && !goals) errors.desiredOutcome = "Enter valid learning goals.";
  if (payload.availability !== undefined && !availability) errors.hoursPerWeek = "Enter valid availability information.";

  form.personal = {
    fullName: readString(personal, "fullName", "fullName", errors),
    email: readString(personal, "email", "email", errors),
    whatsapp: readString(personal, "whatsapp", "whatsapp", errors),
    country: readString(personal, "country", "country", errors),
    city: readString(personal, "city", "city", errors),
    ageRange: readString(personal, "ageRange", "ageRange", errors),
    educationLevel: readString(personal, "educationLevel", "educationLevel", errors),
  };

  const trackValue = typeof payload.track === "string" ? payload.track : "";
  const selectedTrack = learningTracks.find((track) => track.slug === trackValue);
  if (trackValue && !selectedTrack) errors.track = "Choose a valid learning track.";
  form.track = selectedTrack?.slug ?? "";

  form.knowledge = {
    experienceLevel: validateChoice(readString(knowledge, "experienceLevel", "experienceLevel", errors), experienceLevels, "experienceLevel", errors, "experience level"),
    skillsKnown: readString(knowledge, "skillsKnown", "skillsKnown", errors),
    toolsUsed: readString(knowledge, "toolsUsed", "toolsUsed", errors),
    previousProjects: readString(knowledge, "previousProjects", "previousProjects", errors),
    currentKnowledge: readString(knowledge, "currentKnowledge", "currentKnowledge", errors),
  };

  form.goals = {
    desiredOutcome: readString(goals, "desiredOutcome", "desiredOutcome", errors),
    learningPreference: validateChoice(readString(goals, "learningPreference", "learningPreference", errors), learningPreferences, "learningPreference", errors, "learning preference"),
    guidanceNeed: validateChoice(readString(goals, "guidanceNeed", "guidanceNeed", errors), guidanceNeeds, "guidanceNeed", errors, "guidance preference"),
    expectations: readString(goals, "expectations", "expectations", errors),
  };

  form.availability = {
    hoursPerWeek: readString(availability, "hoursPerWeek", "hoursPerWeek", errors),
    preferredSchedule: readString(availability, "preferredSchedule", "preferredSchedule", errors),
    acceptsWeeklyMeet: availability?.acceptsWeeklyMeet === true,
  };
  form.accuracyConfirmed = payload.accuracyConfirmed === true;
  form.manualReviewUnderstood = payload.manualReviewUnderstood === true;

  if (payload.track !== undefined && typeof payload.track !== "string") errors.track = "Choose a valid learning track.";
  if (availability?.acceptsWeeklyMeet !== undefined && typeof availability.acceptsWeeklyMeet !== "boolean") errors.acceptsWeeklyMeet = "Confirm the weekly Google Meet sessions.";
  if (payload.accuracyConfirmed !== undefined && typeof payload.accuracyConfirmed !== "boolean") errors.accuracyConfirmed = "Confirm the accuracy of your answers.";
  if (payload.manualReviewUnderstood !== undefined && typeof payload.manualReviewUnderstood !== "boolean") errors.manualReviewUnderstood = "Confirm that applications are reviewed manually.";

  form.personal.ageRange = validateChoice(form.personal.ageRange, ageRanges, "ageRange", errors, "age range");
  form.personal.educationLevel = validateChoice(form.personal.educationLevel, educationLevels, "educationLevel", errors, "education level");
  form.availability.hoursPerWeek = validateChoice(form.availability.hoursPerWeek, hoursPerWeek, "hoursPerWeek", errors, "weekly time range");
  form.availability.preferredSchedule = validateChoice(form.availability.preferredSchedule, schedules, "preferredSchedule", errors, "schedule");

  for (const step of [1, 2, 3, 4, 5, 7]) {
    const stepErrors = validateApplicationStep(step, form);
    for (const [field, message] of Object.entries(stepErrors) as Array<[keyof ApplicationErrors, string]>) {
      setUnexpectedValueError(errors, field, message);
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, error: "Check the highlighted fields and try again.", fieldErrors: errors };
  }

  return { ok: true, form: form as ValidatedApplicationFormData };
}
