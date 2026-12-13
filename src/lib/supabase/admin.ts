import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { getSupabaseAdminEnvironment } from "@/lib/supabase/server-env";

export class SupabaseClientInitializationError extends Error {
  constructor() {
    super("Supabase admin client initialization failed");
    this.name = "SupabaseClientInitializationError";
  }
}

/** Privileged client for server-only operations. Never import into client code. */
export function createAdminClient() {
  try {
    const { url, secretKey } = getSupabaseAdminEnvironment();

    return createSupabaseClient<Database>(url, secretKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Missing required environment variable:")) throw error;
    if (error instanceof Error && error.message === "SUPABASE_SECRET_KEY must be a server-only Supabase secret key") throw error;
    console.error(JSON.stringify({
      event: "applications_submission_diagnostic",
      category: "supabase_client_initialization_failure",
      errorName: error instanceof Error ? error.name.slice(0, 80) : "UnknownError",
    }));
    throw new SupabaseClientInitializationError();
  }
}
