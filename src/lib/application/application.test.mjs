import assert from "node:assert/strict";
import test from "node:test";
import { learningTracks } from "../../data/tracks.ts";
import { createInitialApplication } from "./types.ts";
import { recommendProgram } from "./recommendation.ts";
import { validateApplicationStep } from "./validation.ts";
import { advanceApplicationStep, moveApplicationStep, updateApplicationAnswer } from "./workflow.ts";
import { createApplicationSubmissionHandler, MAX_APPLICATION_REQUEST_BYTES } from "./submission-handler.ts";

const programFixtures = [
  { slug: "forge-intern", name: "FORGE INTERN", price: "PKR 1,100", billing: "one-time", duration: "6 weeks", suitableFor: "Existing knowledge and independent work.", overview: "Practical tasks and projects.", guidance: "Limited guidance.", training: "Apply existing knowledge.", features: [] },
  { slug: "forge-guided", name: "FORGE GUIDED", price: "PKR 2,500", billing: "one-time", duration: "6 weeks", suitableFor: "Training with support.", overview: "Guided practical experience.", guidance: "Frequent guidance.", training: "Training plus practical experience.", features: [] },
  { slug: "forge-academy", name: "FORGE ACADEMY", price: "PKR 6,500", billing: "per month", total: "PKR 19,500 standard total", duration: "3 months", suitableFor: "Beginner-friendly foundations.", overview: "Structured learning.", guidance: "Structured support.", training: "Foundations and exercises.", features: [] },
];

function completedForm() {
  const form = createInitialApplication();
  form.personal = { fullName: "Sam Learner", email: "sam@example.com", whatsapp: "+923001234567", country: "Pakistan", city: "Lahore", ageRange: "25–34", educationLevel: "Undergraduate" };
  form.track = learningTracks[0].slug;
  form.knowledge = { experienceLevel: "basic", skillsKnown: "HTML", toolsUsed: "VS Code", previousProjects: "A small practice site", currentKnowledge: "I have basic web knowledge." };
  form.goals = { desiredOutcome: "Build a practical portfolio", learningPreference: "guided-learning", guidanceNeed: "some", expectations: "Feedback as I learn" };
  form.availability = { hoursPerWeek: "7–10 hours", preferredSchedule: "Weekends", acceptsWeeklyMeet: true };
  form.accuracyConfirmed = true;
  form.manualReviewUnderstood = true;
  return form;
}

test("validates all personal fields and catches malformed contact details", () => {
  const form = createInitialApplication();
  const emptyErrors = validateApplicationStep(1, form);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.whatsapp);
  assert.ok(emptyErrors.country);
  assert.ok(emptyErrors.city);
  assert.ok(emptyErrors.ageRange);
  assert.ok(emptyErrors.educationLevel);
  form.personal.email = "not-an-email";
  form.personal.whatsapp = "abc";
  const contactErrors = validateApplicationStep(1, form);
  assert.match(contactErrors.email ?? "", /valid email/i);
  assert.match(contactErrors.whatsapp ?? "", /valid phone/i);
});

test("accepts each of the five approved tracks as one selected track", () => {
  for (const track of learningTracks) {
    const form = createInitialApplication();
    form.track = track.slug;
    assert.deepEqual(validateApplicationStep(2, form), {});
  }
  assert.ok(validateApplicationStep(2, createInitialApplication()).track);
});

test("validates knowledge, goals, availability, and final confirmations", () => {
  const form = createInitialApplication();
  assert.ok(validateApplicationStep(3, form).experienceLevel);
  assert.ok(validateApplicationStep(3, form).currentKnowledge);
  assert.ok(validateApplicationStep(4, form).desiredOutcome);
  assert.ok(validateApplicationStep(4, form).learningPreference);
  assert.ok(validateApplicationStep(4, form).guidanceNeed);
  assert.ok(validateApplicationStep(4, form).expectations);
  assert.ok(validateApplicationStep(5, form).hoursPerWeek);
  assert.ok(validateApplicationStep(5, form).preferredSchedule);
  assert.ok(validateApplicationStep(5, form).acceptsWeeklyMeet);
  assert.ok(validateApplicationStep(7, form).accuracyConfirmed);
  assert.ok(validateApplicationStep(7, form).manualReviewUnderstood);
  const completed = completedForm();
  assert.deepEqual(validateApplicationStep(3, completed), {});
  assert.deepEqual(validateApplicationStep(4, completed), {});
  assert.deepEqual(validateApplicationStep(5, completed), {});
  assert.deepEqual(validateApplicationStep(7, completed), {});
});

test("recommends Academy for a beginner seeking structured learning and frequent support", () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "beginner";
  form.knowledge.skillsKnown = "";
  form.knowledge.toolsUsed = "";
  form.knowledge.previousProjects = "";
  form.goals.learningPreference = "structured-training";
  form.goals.guidanceNeed = "frequent";
  form.goals.desiredOutcome = "Learn the foundations from the beginning";
  const suggestion = recommendProgram(form, programFixtures, "Web Development");
  assert.equal(suggestion.program.slug, "forge-academy");
});

test("recommends Guided when an applicant wants more training and mentor feedback", () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "basic";
  form.goals.learningPreference = "guided-learning";
  form.goals.guidanceNeed = "frequent";
  form.goals.expectations = "Frequent mentor feedback and check-ins";
  const suggestion = recommendProgram(form, programFixtures, "Web Development");
  assert.equal(suggestion.program.slug, "forge-guided");
});

test("recommends Intern for experienced applicants who prefer limited guidance and have evidence of practice", () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "intermediate";
  form.knowledge.skillsKnown = "HTML, CSS, JavaScript";
  form.knowledge.toolsUsed = "VS Code, GitHub";
  form.goals.learningPreference = "practical-experience";
  form.goals.guidanceNeed = "limited";
  form.goals.desiredOutcome = "Work independently on practical projects and build a portfolio";
  const suggestion = recommendProgram(form, programFixtures, "Web Development");
  assert.equal(suggestion.program.slug, "forge-intern");
  assert.ok(suggestion.scores["forge-intern"] > suggestion.scores["forge-guided"]);
});

test("does not suggest Intern to a beginner even when limited guidance is selected", () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "beginner";
  form.knowledge.skillsKnown = "";
  form.knowledge.toolsUsed = "";
  form.knowledge.previousProjects = "";
  form.goals.guidanceNeed = "limited";
  const suggestion = recommendProgram(form, programFixtures, "UI/UX Design");
  assert.notEqual(suggestion.program.slug, "forge-intern");
  assert.equal(suggestion.scores["forge-intern"], Number.NEGATIVE_INFINITY);
});

test("back/next movement stays within the wizard and preserves answers between steps", () => {
  const initial = createInitialApplication();
  const withName = updateApplicationAnswer(initial, "personal", "fullName", "Sam Learner");
  const withEmail = updateApplicationAnswer(withName, "personal", "email", "sam@example.com");
  const withTrack = { ...withEmail, track: "web-development" };
  const nextStep = moveApplicationStep(2);
  const backStep = moveApplicationStep(1);

  assert.equal(nextStep, 2);
  assert.equal(backStep, 1);
  assert.equal(advanceApplicationStep(2, false), 2);
  assert.equal(advanceApplicationStep(2, true), 3);
  assert.equal(moveApplicationStep(0), 1);
  assert.equal(moveApplicationStep(8), 7);
  assert.equal(withTrack.personal.fullName, "Sam Learner");
  assert.equal(withTrack.personal.email, "sam@example.com");
  assert.equal(withTrack.track, "web-development");
  assert.equal(withTrack.availability.hoursPerWeek, "");
});

function createSubmitHandler(result = { applicationId: "SF-20261213-0123456789ABCDEF", errorCode: null }) {
  let insertedRecord;
  let insertCalls = 0;
  const handler = createApplicationSubmissionHandler({
    async insertApplication(record) {
      insertedRecord = record;
      insertCalls += 1;
      return result;
    },
  });
  return { handler, getInsertedRecord: () => insertedRecord, getInsertCalls: () => insertCalls };
}

function submissionRequest(payload, { body, headers = {} } = {}) {
  return new Request("https://skillforge.test/api/applications", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: body ?? JSON.stringify(payload),
  });
}

test("submits a valid application, recalculates recommendation on the server, and returns the database Application ID", async () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "intermediate";
  form.goals.learningPreference = "practical-experience";
  form.goals.guidanceNeed = "limited";
  form.knowledge.skillsKnown = "HTML, CSS, JavaScript";
  form.knowledge.toolsUsed = "VS Code, GitHub";
  form.goals.desiredOutcome = "Work independently on practical projects and build a portfolio";

  const { handler, getInsertedRecord } = createSubmitHandler();
  const response = await handler(submissionRequest(form));
  const result = await response.json();
  const inserted = getInsertedRecord();

  assert.equal(response.status, 201);
  assert.equal(result.applicationId, "SF-20261213-0123456789ABCDEF");
  assert.match(result.message, /received and will be reviewed/i);
  assert.equal(inserted.recommended_program, "forge-intern");
  assert.equal(inserted.selected_track, "web-development");
  assert.equal(inserted.accepts_weekly_meet, true);
  assert.equal(inserted.accuracy_confirmed, true);
  assert.equal(inserted.manual_review_understood, true);
  assert.deepEqual(Object.keys(inserted).sort(), [
    "accepts_weekly_meet", "accuracy_confirmed", "age_range", "city", "country", "current_knowledge", "desired_outcome", "education_level", "email", "experience_level", "expectations", "full_name", "guidance_need", "hours_per_week", "learning_preference", "manual_review_understood", "previous_projects", "recommended_program", "selected_track", "skills_known", "tools_used", "whatsapp", "preferred_schedule",
  ].sort());
  assert.equal("status" in inserted, false);
  assert.equal("id" in inserted, false);
  assert.equal("application_id" in inserted, false);
  assert.equal("reviewed_track" in inserted, false);
  assert.equal("created_at" in inserted, false);
});

test("rejects missing required fields and invalid track/program values before database access", async () => {
  const missing = createSubmitHandler();
  const missingResponse = await missing.handler(submissionRequest({}));
  const missingResult = await missingResponse.json();
  assert.equal(missingResponse.status, 400);
  assert.ok(missingResult.fieldErrors.fullName);
  assert.ok(missingResult.fieldErrors.track);
  assert.equal(missing.getInsertCalls(), 0);

  const invalidTrackForm = completedForm();
  invalidTrackForm.track = "not-a-track";
  const invalidTrack = createSubmitHandler();
  const invalidTrackResponse = await invalidTrack.handler(submissionRequest(invalidTrackForm));
  assert.equal(invalidTrackResponse.status, 400);
  assert.ok((await invalidTrackResponse.json()).fieldErrors.track);
  assert.equal(invalidTrack.getInsertCalls(), 0);

  const invalidProgramForm = { ...completedForm(), recommended_program: "not-a-program" };
  const invalidProgram = createSubmitHandler();
  const invalidProgramResponse = await invalidProgram.handler(submissionRequest(invalidProgramForm));
  assert.equal(invalidProgramResponse.status, 400);
  assert.match((await invalidProgramResponse.json()).error, /unsupported fields/i);
  assert.equal(invalidProgram.getInsertCalls(), 0);
});

test("rejects client attempts to inject privileged and database-generated fields", async () => {
  const privilegedFields = {
    id: "00000000-0000-4000-8000-000000000001",
    application_id: "SF-FAKE",
    status: "Selected",
    reviewed_track: "ui-ux-design",
    reviewed_program: "forge-intern",
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  };
  for (const [field, value] of Object.entries(privilegedFields)) {
    const { handler, getInsertCalls } = createSubmitHandler();
    const response = await handler(submissionRequest({ ...completedForm(), [field]: value }));
    assert.equal(response.status, 400, `${field} should be rejected`);
    assert.equal(getInsertCalls(), 0, `${field} must never reach the database`);
  }
});

test("recalculates recommendations instead of trusting a client recommendation field", async () => {
  const form = completedForm();
  form.knowledge.experienceLevel = "beginner";
  form.goals.learningPreference = "structured-training";
  form.goals.guidanceNeed = "frequent";
  form.knowledge.skillsKnown = "";
  form.knowledge.toolsUsed = "";
  form.knowledge.previousProjects = "";
  form.recommendedProgram = "forge-intern";

  const { handler, getInsertCalls } = createSubmitHandler();
  const response = await handler(submissionRequest(form));
  assert.equal(response.status, 400);
  assert.equal(getInsertCalls(), 0);

  const cleanForm = { ...form };
  delete cleanForm.recommendedProgram;
  const valid = createSubmitHandler();
  const validResponse = await valid.handler(submissionRequest(cleanForm));
  assert.equal(validResponse.status, 201);
  assert.equal(valid.getInsertedRecord().recommended_program, "forge-academy");
});

test("maps duplicate and database errors to safe responses without exposing internals", async () => {
  const duplicate = createSubmitHandler({ applicationId: null, errorCode: "23505" });
  const duplicateResponse = await duplicate.handler(submissionRequest(completedForm()));
  assert.equal(duplicateResponse.status, 409);
  assert.match((await duplicateResponse.json()).error, /may already have been received/i);

  const failure = createSubmitHandler({ applicationId: null, errorCode: "42501: private database detail" });
  const failureResponse = await failure.handler(submissionRequest(completedForm()));
  assert.equal(failureResponse.status, 503);
  const failureBody = await failureResponse.json();
  assert.match(failureBody.error, /try again later/i);
  assert.doesNotMatch(JSON.stringify(failureBody), /42501|private database detail/i);
});

test("enforces request-size and JSON content-type limits", async () => {
  const tooLarge = createSubmitHandler();
  const oversizedResponse = await tooLarge.handler(submissionRequest(null, {
    body: JSON.stringify({ padding: "x".repeat(MAX_APPLICATION_REQUEST_BYTES + 1) }),
  }));
  assert.equal(oversizedResponse.status, 413);
  assert.equal(tooLarge.getInsertCalls(), 0);

  const wrongType = createSubmitHandler();
  const contentTypeResponse = await wrongType.handler(submissionRequest(completedForm(), {
    headers: { "content-type": "text/plain" },
  }));
  assert.equal(contentTypeResponse.status, 415);
  assert.equal(wrongType.getInsertCalls(), 0);

  const crossSite = createSubmitHandler();
  const crossSiteResponse = await crossSite.handler(submissionRequest(completedForm(), {
    headers: { "sec-fetch-site": "cross-site" },
  }));
  assert.equal(crossSiteResponse.status, 403);
  assert.equal(crossSite.getInsertCalls(), 0);
});
