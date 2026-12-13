import type { TrackSlug } from "@/data/tracks";

export type ExperienceLevel = "beginner" | "basic" | "intermediate" | "advanced";
export type LearningPreference = "structured-training" | "guided-learning" | "practical-experience";
export type GuidanceNeed = "frequent" | "some" | "limited";

export type PersonalInformation = {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  city: string;
  ageRange: string;
  educationLevel: string;
};

export type KnowledgeAndExperience = {
  experienceLevel: ExperienceLevel | "";
  skillsKnown: string;
  toolsUsed: string;
  previousProjects: string;
  currentKnowledge: string;
};

export type LearningGoals = {
  desiredOutcome: string;
  learningPreference: LearningPreference | "";
  guidanceNeed: GuidanceNeed | "";
  expectations: string;
};

export type AvailabilityInformation = {
  hoursPerWeek: string;
  preferredSchedule: string;
  acceptsWeeklyMeet: boolean;
};

export type ApplicationFormData = {
  personal: PersonalInformation;
  track: TrackSlug | "";
  knowledge: KnowledgeAndExperience;
  goals: LearningGoals;
  availability: AvailabilityInformation;
  accuracyConfirmed: boolean;
  manualReviewUnderstood: boolean;
};

export type ApplicationField =
  | keyof PersonalInformation
  | "track"
  | keyof KnowledgeAndExperience
  | keyof LearningGoals
  | keyof AvailabilityInformation
  | "accuracyConfirmed"
  | "manualReviewUnderstood";

export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

export function createInitialApplication(): ApplicationFormData {
  return {
    personal: {
      fullName: "",
      email: "",
      whatsapp: "",
      country: "",
      city: "",
      ageRange: "",
      educationLevel: "",
    },
    track: "",
    knowledge: {
      experienceLevel: "",
      skillsKnown: "",
      toolsUsed: "",
      previousProjects: "",
      currentKnowledge: "",
    },
    goals: {
      desiredOutcome: "",
      learningPreference: "",
      guidanceNeed: "",
      expectations: "",
    },
    availability: {
      hoursPerWeek: "",
      preferredSchedule: "",
      acceptsWeeklyMeet: false,
    },
    accuracyConfirmed: false,
    manualReviewUnderstood: false,
  };
}
