import type { ApplicationFormData } from "@/lib/application/types";

export function moveApplicationStep(requestedStep: number) {
  return Math.min(7, Math.max(1, requestedStep));
}

export function advanceApplicationStep(currentStep: number, isValid: boolean) {
  return isValid ? moveApplicationStep(currentStep + 1) : moveApplicationStep(currentStep);
}

export function updateApplicationAnswer<
  Section extends "personal" | "knowledge" | "goals" | "availability",
  Key extends keyof ApplicationFormData[Section],
>(
  form: ApplicationFormData,
  section: Section,
  key: Key,
  value: ApplicationFormData[Section][Key],
): ApplicationFormData {
  return {
    ...form,
    [section]: {
      ...form[section],
      [key]: value,
    },
  } as ApplicationFormData;
}
