export type AdminRole = "owner" | "admin";
export type AdminAuthorization =
  | { status: "unauthenticated" }
  | { status: "forbidden" }
  | { status: "authorized"; userId: string; role: AdminRole };

/** Resolve authorization only from a verified Auth ID and a database role row. */
export function resolveAdminAuthorization(
  userId: string | null,
  role: string | null,
  roleLookupFailed = false,
): AdminAuthorization {
  if (!userId) return { status: "unauthenticated" };
  if (roleLookupFailed || (role !== "owner" && role !== "admin")) return { status: "forbidden" };
  return { status: "authorized", userId, role };
}
