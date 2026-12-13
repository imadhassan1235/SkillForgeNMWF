import type { Program } from "@/data/programs";
import type { ApplicationFormData } from "@/lib/application/types";

export type ProgramScore = Record<Program["slug"], number>;

export type ProgramRecommendation = {
  program: Program;
  scores: ProgramScore;
  reasons: string[];
};

function countEntries(value: string) {
  return value.split(/[,\n;]/).map((item) => item.trim()).filter(Boolean).length;
}

export function recommendProgram(
  form: ApplicationFormData,
  availablePrograms: readonly Program[],
  trackTitle: string,
): ProgramRecommendation {
  const scores: ProgramScore = {
    "forge-intern": 0,
    "forge-guided": 0,
    "forge-academy": 0,
  };
  const experience = form.knowledge.experienceLevel;

  if (experience === "beginner") {
    scores["forge-academy"] += 6;
    scores["forge-guided"] += 1;
  } else if (experience === "basic") {
    scores["forge-academy"] += 2;
    scores["forge-guided"] += 4;
    scores["forge-intern"] += 1;
  } else if (experience === "intermediate") {
    scores["forge-guided"] += 2;
    scores["forge-intern"] += 4;
  } else if (experience === "advanced") {
    scores["forge-guided"] += 1;
    scores["forge-intern"] += 5;
  }

  const knownSkillCount = Math.min(countEntries(form.knowledge.skillsKnown), 2);
  const knownToolCount = Math.min(countEntries(form.knowledge.toolsUsed), 2);
  scores["forge-intern"] += knownSkillCount + knownToolCount;
  scores["forge-guided"] += knownSkillCount + knownToolCount;

  const hasProjectExperience = Boolean(form.knowledge.previousProjects.trim());
  if (hasProjectExperience) {
    if (experience === "beginner") {
      scores["forge-guided"] += 2;
      scores["forge-academy"] += 1;
    } else {
      scores["forge-intern"] += 2;
      scores["forge-guided"] += 2;
    }
  }

  if (form.goals.learningPreference === "structured-training") {
    scores["forge-academy"] += 4;
    scores["forge-guided"] += 1;
  } else if (form.goals.learningPreference === "guided-learning") {
    scores["forge-guided"] += 4;
    scores["forge-academy"] += 1;
  } else if (form.goals.learningPreference === "practical-experience") {
    scores["forge-intern"] += 3;
    scores["forge-guided"] += 2;
  }

  if (form.goals.guidanceNeed === "frequent") {
    scores["forge-guided"] += 5;
    scores["forge-academy"] += 2;
    scores["forge-intern"] -= 2;
  } else if (form.goals.guidanceNeed === "some") {
    scores["forge-guided"] += 3;
    scores["forge-academy"] += 1;
  } else if (form.goals.guidanceNeed === "limited") {
    scores["forge-intern"] += 4;
    scores["forge-guided"] += 1;
  }

  const goalText = `${form.goals.desiredOutcome} ${form.goals.expectations}`.toLocaleLowerCase();
  if (/foundation|beginner|start from|structured/.test(goalText)) scores["forge-academy"] += 2;
  if (/feedback|mentor|guided|check-in|support/.test(goalText)) scores["forge-guided"] += 2;
  if (/independent|portfolio|practical project|internship/.test(goalText)) {
    scores["forge-guided"] += 1;
    if (experience !== "beginner") scores["forge-intern"] += 1;
  }

  const hasKnowledgeEvidence = Boolean(
    form.knowledge.skillsKnown.trim() ||
    form.knowledge.toolsUsed.trim() ||
    form.knowledge.previousProjects.trim() ||
    form.knowledge.currentKnowledge.trim(),
  );
  const internFitsIndependence = experience !== "" && experience !== "beginner" && form.goals.guidanceNeed === "limited" && hasKnowledgeEvidence;
  if (!internFitsIndependence) scores["forge-intern"] = Number.NEGATIVE_INFINITY;

  const tieBreakOrder: Program["slug"][] = ["forge-guided", "forge-academy", "forge-intern"];
  const recommendedSlug = [...tieBreakOrder].sort((first, second) => scores[second] - scores[first])[0];
  const program = availablePrograms.find((option) => option.slug === recommendedSlug);
  if (!program) throw new Error(`No program data found for recommendation: ${recommendedSlug}`);

  const reasons: string[] = [];
  if (program.slug === "forge-academy") {
    if (experience === "beginner") reasons.push("Your current experience level makes a foundations-first program a suitable starting point.");
    if (form.goals.learningPreference === "structured-training") reasons.push("You said you want structured training, which aligns with the Academy learning format.");
    if (form.goals.guidanceNeed === "frequent") reasons.push("You requested frequent guidance, which was considered alongside Academy's structured support.");
  } else if (program.slug === "forge-guided") {
    if (form.goals.learningPreference === "guided-learning" || form.goals.guidanceNeed === "frequent" || form.goals.guidanceNeed === "some") {
      reasons.push("Your preference for guidance aligns with regular check-ins alongside practical experience.");
    }
  } else {
    reasons.push("Your existing knowledge, evidence of practice, and preference to work more independently align with limited-guidance practical experience.");
  }
  if (hasProjectExperience) reasons.push("You described previous project or practical experience, which was considered in this suggestion.");
  if (knownSkillCount + knownToolCount > 0) reasons.push("The skills and tools you listed were considered as evidence of prior familiarity.");
  if (goalText.trim()) reasons.push(`Your goals for the ${trackTitle} track were included as context for the suggestion.`);

  return { program, scores, reasons };
}
