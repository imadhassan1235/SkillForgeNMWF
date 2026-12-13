import { createApplicationSubmissionHandler } from "@/lib/application/submission-handler";
import { createAdminClient } from "@/lib/supabase/admin";

const handleSubmission = createApplicationSubmissionHandler({
  async insertApplication(record) {
    const admin = createAdminClient();
    const { data, error, status } = await admin
      .from("applications")
      .insert(record)
      .select("application_id")
      .single();

    if (error) {
      // Avoid logging raw PostgREST text: constraint details may contain the
      // inserted row. Keep only generic diagnostic phrases from the message.
      const rawMessage = error.message ?? "";
      const safeMessage = ["permission denied", "relation", "does not exist", "violates", "invalid input", "connection", "timeout"]
        .filter((phrase) => rawMessage.toLowerCase().includes(phrase))
        .join(", ") || "Database request failed";
      console.error(JSON.stringify({
        event: "applications_submission_diagnostic",
        category: "supabase_insert_failure",
        errorCode: error.code ?? null,
        httpStatus: status,
        message: safeMessage,
      }));
    }

    return {
      applicationId: data?.application_id ?? null,
      errorCode: error?.code ?? null,
      hasError: error !== null,
    };
  },
});

export const runtime = "nodejs";
export const POST = handleSubmission;
