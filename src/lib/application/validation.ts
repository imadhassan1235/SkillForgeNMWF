import type { ApplicationErrors, ApplicationFormData } from "@/lib/application/types";

export const APPLICATION_STEP_COUNT = 7;

export function validateApplicationStep(step: number, form: ApplicationFormData): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const required = (value: string, field: keyof ApplicationErrors, label: string) => {
    if (!value.trim()) errors[field] = `${label} is required.`;
  };

  if (step === 1) {
    required(form.personal.fullName, "fullName", "Full name");
    required(form.personal.email, "email", "Email address");
    if (form.personal.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.personal.email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    required(form.personal.whatsapp, "whatsapp", "WhatsApp number");
    if (form.personal.whatsapp.trim() && !/^\+?[\d\s().-]{7,20}$/.test(form.personal.whatsapp.trim())) {
      errors.whatsapp = "Enter a valid phone number, including country code if possible.";
    }
    required(form.personal.country, "country", "Country");
    required(form.personal.city, "city", "City");
    required(form.personal.ageRange, "ageRange", "Age range");
    required(form.personal.educationLevel, "educationLevel", "Education level");
  }

  if (step === 2 && !form.track) errors.track = "Choose one learning track to continue.";

  if (step === 3) {
    required(form.knowledge.experienceLevel, "experienceLevel", "Experience level");
    required(form.knowledge.currentKnowledge, "currentKnowledge", "Current knowledge description");
  }

  if (step === 4) {
    required(form.goals.desiredOutcome, "desiredOutcome", "Learning goal");
    required(form.goals.learningPreference, "learningPreference", "Preferred learning style");
    required(form.goals.guidanceNeed, "guidanceNeed", "Mentor guidance preference");
    required(form.goals.expectations, "expectations", "Program expectations");
  }

  if (step === 5) {
    required(form.availability.hoursPerWeek, "hoursPerWeek", "Available hours per week");
    required(form.availability.preferredSchedule, "preferredSchedule", "Preferred schedule");
    if (!form.availability.acceptsWeeklyMeet) {
      errors.acceptsWeeklyMeet = "Please confirm you understand the weekly live Google Meet sessions are part of the programs.";
    }
  }

  if (step === 7) {
    if (!form.accuracyConfirmed) errors.accuracyConfirmed = "Please confirm your answers are accurate.";
    if (!form.manualReviewUnderstood) errors.manualReviewUnderstood = "Please confirm you understand applications are reviewed manually and submission does not guarantee selection.";
  }

  return errors;
}
