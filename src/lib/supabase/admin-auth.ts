import "server-only";

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { resolveAdminAuthorization } from "@/lib/supabase/admin-auth-policy";
import type { AdminAuthorization } from "@/lib/supabase/admin-auth-policy";

/** Verify the Supabase Auth identity, then load its trusted database role. */
export async function getAdminAuthorization(): Promise<AdminAuthorization> {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) return resolveAdminAuthorization(null, null);

  const { data: roleRecord, error: roleError } = await supabase
    .from("admin_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  return resolveAdminAuthorization(user.id, roleRecord?.role ?? null, Boolean(roleError));
}

/** Apply authorization consistently in future protected Route Handlers. */
export async function requireAdminApiAccess() {
  const authorization = await getAdminAuthorization();
  if (authorization.status === "unauthenticated") {
    return { authorization, response: NextResponse.json({ error: "Authentication required" }, { status: 401 }) } as const;
  }
  if (authorization.status === "forbidden") {
    return { authorization, response: NextResponse.json({ error: "Access denied" }, { status: 403 }) } as const;
  }
  return { authorization, response: null } as const;
}

/** Restrict future invite/revoke handlers to the owner role. */
export async function requireOwnerApiAccess() {
  const result = await requireAdminApiAccess();
  if (result.response || result.authorization.role === "owner") return result;
  return {
    authorization: result.authorization,
    response: NextResponse.json({ error: "Access denied" }, { status: 403 }),
  } as const;
}

