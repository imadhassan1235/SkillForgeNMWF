import { learningTracks } from "../../data/tracks.ts";
import { programs } from "../../data/programs.ts";
import { recommendProgram } from "./recommendation.ts";
import { parseApplicationSubmission } from "./server-validation.ts";
import type { ValidatedApplicationFormData } from "./server-validation.ts";
import type { Database } from "../supabase/database.types.ts";

export const MAX_APPLICATION_REQUEST_BYTES = 64 * 1024;

type ApplicationInsert = Database["public"]["Tables"]["applications"]["Insert"];

export type InsertApplicationResult = {
  applicationId: string | null;
  errorCode: string | null;
  hasError?: boolean;
};

export type SubmissionDependencies = {
  insertApplication: (record: ApplicationInsert) => Promise<InsertApplicationResult>;
};

function jsonResponse(body: object, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function safeExceptionSummary(error: unknown) {
  const name = error instanceof Error ? error.name : "UnknownError";
  return {
    errorName: name.slice(0, 80),
    message: "Unexpected server-side failure",
  };
}

function logSubmissionFailure(category: string, error?: unknown) {
  console.error(JSON.stringify({
    event: "applications_submission_diagnostic",
    category,
    ...(error === undefined ? {} : safeExceptionSummary(error)),
  }));
}

async function readBodyWithinLimit(request: Request): Promise<string | null> {
  if (!request.body) return null;

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_APPLICATION_REQUEST_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function applicationRecord(form: ValidatedApplicationFormData): ApplicationInsert {
  const track = learningTracks.find((candidate) => candidate.slug === form.track);
  if (!track) throw new Error("Validated application track was not found");

  const recommendation = recommendProgram(form, programs, track.title);

  return {
    full_name: form.personal.fullName,
    email: form.personal.email,
    whatsapp: form.personal.whatsapp,
    country: form.personal.country,
    city: form.personal.city,
    age_range: form.personal.ageRange,
    education_level: form.personal.educationLevel,
    selected_track: track.slug,
    experience_level: form.knowledge.experienceLevel,
    skills_known: form.knowledge.skillsKnown,
    tools_used: form.knowledge.toolsUsed,
    previous_projects: form.knowledge.previousProjects,
    current_knowledge: form.knowledge.currentKnowledge,
    desired_outcome: form.goals.desiredOutcome,
    learning_preference: form.goals.learningPreference,
    guidance_need: form.goals.guidanceNeed,
    expectations: form.goals.expectations,
    hours_per_week: form.availability.hoursPerWeek,
    preferred_schedule: form.availability.preferredSchedule,
    accepts_weekly_meet: true,
    accuracy_confirmed: true,
    manual_review_understood: true,
    recommended_program: recommendation.program.slug,
  };
}

export function createApplicationSubmissionHandler(dependencies: SubmissionDependencies) {
  return async function POST(request: Request): Promise<Response> {
    const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return jsonResponse({ error: "Send your application using the supported form." }, 415);
    }

    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return jsonResponse({ error: "This request could not be accepted." }, 403);
    }

    const contentLength = request.headers.get("content-length");
    if (contentLength !== null) {
      if (!/^\d+$/.test(contentLength)) return jsonResponse({ error: "The request could not be read." }, 400);
      if (Number(contentLength) > MAX_APPLICATION_REQUEST_BYTES) {
        return jsonResponse({ error: "The application is too large. Shorten your answers and try again." }, 413);
      }
    }

    let bodyText: string | null;
    try {
      bodyText = await readBodyWithinLimit(request);
    } catch {
      return jsonResponse({ error: "The request could not be read. Check the form and try again." }, 400);
    }
    if (bodyText === null) {
      return jsonResponse({ error: "The application is too large. Shorten your answers and try again." }, 413);
    }

    let payload: unknown;
    try {
      payload = JSON.parse(bodyText) as unknown;
    } catch {
      return jsonResponse({ error: "The application data could not be read. Review your answers and try again." }, 400);
    }

    const parsed = parseApplicationSubmission(payload);
    if (!parsed.ok) {
      return jsonResponse({ error: parsed.error, fieldErrors: parsed.fieldErrors }, 400);
    }

    try {
      const record = applicationRecord(parsed.form);
      const result = await dependencies.insertApplication(record);
      if (result.errorCode === "23505") {
        return jsonResponse({ error: "This application may already have been received. Contact SkillForge if you need help." }, 409);
      }
      if (result.hasError) {
        return jsonResponse({ error: "We could not receive your application right now. Please try again later." }, 503);
      }
      if (!result.applicationId) {
        logSubmissionFailure("missing_generated_application_id");
        return jsonResponse({ error: "We could not receive your application right now. Please try again later." }, 503);
      }

      return jsonResponse({
        applicationId: result.applicationId,
        message: "Your application has been received and will be reviewed by the SkillForge team.",
      }, 201);
    } catch (error) {
      const category = error instanceof Error && (
        error.message.startsWith("Missing required environment variable:") ||
        error.message === "SUPABASE_SECRET_KEY must be a server-only Supabase secret key" ||
        error.message.startsWith("NEXT_PUBLIC_SUPABASE_URL must")
      ) ? "environment_configuration_failure"
        : error instanceof Error && error.name === "SupabaseClientInitializationError"
          ? "supabase_client_initialization_failure"
          : "unexpected_server_exception";
      logSubmissionFailure(category, error);
      return jsonResponse({ error: "We could not receive your application right now. Please try again later." }, 503);
    }
  };
}
