import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Trusted operator-only bootstrap helper. Call from a private one-off script
 * or controlled server environment after creating the Auth user. Never expose
 * this function through a public route or client component.
 */
export async function bootstrapInitialOwner(userId: string) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId)) {
    throw new Error("A valid Auth user UUID is required");
  }

  const admin = createAdminClient();
  const { data: existingOwner, error: lookupError } = await admin
    .from("admin_roles")
    .select("user_id")
    .eq("role", "owner")
    .maybeSingle();

  if (lookupError) throw new Error("Unable to verify existing owner state");
  if (existingOwner) {
    if (existingOwner.user_id === userId) return { created: false, alreadyOwner: true } as const;
    throw new Error("An initial owner is already established");
  }

  const { error: insertError } = await admin
    .from("admin_roles")
    .insert({ user_id: userId, role: "owner" });

  if (insertError?.code === "23505") {
    const { data: ownerAfterRace } = await admin
      .from("admin_roles")
      .select("user_id")
      .eq("role", "owner")
      .maybeSingle();
    if (ownerAfterRace?.user_id === userId) return { created: false, alreadyOwner: true } as const;
    throw new Error("Another owner was established during bootstrap");
  }
  if (insertError) throw new Error("Unable to establish initial owner");

  return { created: true, alreadyOwner: false } as const;
}
