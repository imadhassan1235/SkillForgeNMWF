import "server-only";

import { getSupabasePublicEnvironment } from "@/lib/supabase/env";

function logConfigurationFailure(error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown environment validation failure";
  // Validation errors contain variable names and fixed validation text only.
  console.error(JSON.stringify({
    event: "applications_submission_diagnostic",
    category: "environment_configuration_failure",
    message: message.slice(0, 240),
  }));
}

export function getSupabaseAdminEnvironment() {
  let url: string;
  try {
    ({ url } = getSupabasePublicEnvironment());
  } catch (error) {
    logConfigurationFailure(error);
    throw error;
  }
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!secretKey) {
    const error = new Error("Missing required environment variable: SUPABASE_SECRET_KEY");
    logConfigurationFailure(error);
    throw error;
  }

  if (secretKey === process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const error = new Error("SUPABASE_SECRET_KEY must be a server-only Supabase secret key");
    logConfigurationFailure(error);
    throw error;
  }

  return { url, secretKey };
}
