import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { getAdminAuthorization } from "@/lib/supabase/admin-auth";
import type { AdminAuthorization } from "@/lib/supabase/admin-auth-policy";
import type { ApplicationStatus, Database, TrackSlug } from "@/lib/supabase/database.types";
import {
  getApplicationRange,
  isApplicationUuid,
  isManagementSchemaMissingErrorCode,
  parseApplicationListFilters,
  parseApplicationStatus,
  parseInternalNote,
  type ApplicationListFilters,
} from "@/lib/admin/application-management-policy";
import { learningTracks } from "@/data/tracks";

type ApplicationRow = Database["public"]["Tables"]["applications"]["Row"];
type ApplicationListRow = Pick<ApplicationRow,
  "id" | "application_id" | "full_name" | "email" | "selected_track" |
  "recommended_program" | "status" | "created_at"
>;

export class ApplicationManagementError extends Error {
  constructor(readonly status: 401 | 403 | 404 | 400 | 503, message: string) {
    super(message);
    this.name = "ApplicationManagementError";
  }
}

async function authorizedContext() {
  let authorization: AdminAuthorization;
  try {
    authorization = await getAdminAuthorization();
  } catch {
    throw new ApplicationManagementError(503, "Application data is temporarily unavailable.");
  }
  if (authorization.status === "unauthenticated") {
    throw new ApplicationManagementError(401, "Authentication required.");
  }
  if (authorization.status !== "authorized") {
    throw new ApplicationManagementError(403, "Access denied.");
  }

  try {
    return { client: createAdminClient(), authorization };
  } catch {
    throw new ApplicationManagementError(503, "Application data is temporarily unavailable.");
  }
}

function failDatabaseRequest(operation: string, error: { code?: string | null }, httpStatus?: number) {
  console.error(JSON.stringify({
    event: "application_management_database_diagnostic",
    category: "database_query_failed",
    operation,
    errorCode: error.code ?? null,
    httpStatus: httpStatus ?? null,
  }));
  throw new ApplicationManagementError(503, "Application data is temporarily unavailable.");
}

export async function getDashboardOverview() {
  const { client } = await authorizedContext();
  const statuses: ApplicationStatus[] = ["New", "Under Review", "Shortlisted", "Selected", "Rejected"];

  const counts = await Promise.all(statuses.map(async (status) => {
    const { count, error, status: httpStatus } = await client
      .from("applications")
      .select("id", { count: "exact", head: true })
      .eq("status", status);
    if (error) failDatabaseRequest("dashboard_status_count", error, httpStatus);
    return [status, count ?? 0] as const;
  }));
  const countByStatus = Object.fromEntries(counts) as Record<ApplicationStatus, number>;

  const { data: recentApplications, error: recentError, status: recentStatus } = await client
    .from("applications")
    .select("id, application_id, full_name, email, selected_track, recommended_program, status, created_at")
    .order("created_at", { ascending: false })
    .limit(8);
  if (recentError) failDatabaseRequest("dashboard_recent_applications", recentError, recentStatus);

  return {
    total: statuses.reduce((sum, status) => sum + countByStatus[status], 0),
    pending: countByStatus.New + countByStatus["Under Review"] + countByStatus.Shortlisted,
    countByStatus,
    recentApplications: (recentApplications ?? []) as ApplicationListRow[],
  };
}

export async function getApplicationList(input: Record<string, string | string[] | undefined>) {
  const { client } = await authorizedContext();
  const tracks = learningTracks.map((track) => track.slug) as TrackSlug[];
  const filters = parseApplicationListFilters(input, tracks);
  const { from, to } = getApplicationRange(filters);

  let query = client
    .from("applications")
    .select("id, application_id, full_name, email, selected_track, recommended_program, status, created_at", { count: "exact" });

  if (filters.search) {
    const pattern = `*${filters.search}*`;
    query = query.or(`full_name.ilike.${pattern},email.ilike.${pattern}`);
  }
  if (filters.status) query = query.eq("status", filters.status);
  if (filters.track) query = query.eq("selected_track", filters.track);

  const { data, error, count, status } = await query
    .order("created_at", { ascending: filters.sort === "oldest" })
    .range(from, to);
  if (error) failDatabaseRequest("application_list", error, status);

  return {
    applications: (data ?? []) as ApplicationListRow[],
    total: count ?? 0,
    filters,
    pageCount: Math.max(1, Math.ceil((count ?? 0) / filters.pageSize)),
  };
}

export async function getApplicationDetail(applicationId: string) {
  if (!isApplicationUuid(applicationId)) throw new ApplicationManagementError(404, "Application not found.");
  const { client } = await authorizedContext();

  const [applicationResult, notesResult, historyResult] = await Promise.all([
    client.from("applications").select("*").eq("id", applicationId).maybeSingle(),
    client.from("application_admin_notes").select("id, author_id, body, created_at").eq("application_id", applicationId).order("created_at", { ascending: false }).limit(100),
    client.from("application_status_history").select("id, previous_status, new_status, changed_by, created_at").eq("application_id", applicationId).order("created_at", { ascending: false }).limit(100),
  ]);

  if (applicationResult.error) failDatabaseRequest("application_detail", applicationResult.error, applicationResult.status);
  if (!applicationResult.data) throw new ApplicationManagementError(404, "Application not found.");

  const notesMissing = notesResult.error && isManagementSchemaMissingErrorCode(notesResult.error.code);
  const historyMissing = historyResult.error && isManagementSchemaMissingErrorCode(historyResult.error.code);
  if (notesMissing || historyMissing) {
    if (notesMissing) logMissingManagementTable("application_admin_notes", notesResult.error.code, notesResult.status);
    if (historyMissing) logMissingManagementTable("application_status_history", historyResult.error.code, historyResult.status);
    return {
      application: applicationResult.data,
      notes: [],
      history: [],
      managementUnavailable: true,
    };
  }

  if (notesResult.error) failDatabaseRequest("application_notes", notesResult.error, notesResult.status);
  if (historyResult.error) failDatabaseRequest("application_status_history", historyResult.error, historyResult.status);

  return {
    application: applicationResult.data,
    notes: notesResult.data ?? [],
    history: historyResult.data ?? [],
    managementUnavailable: false,
  };
}

function logMissingManagementTable(table: string, errorCode: string | null, httpStatus: number) {
  console.error(JSON.stringify({
    event: "application_management_database_diagnostic",
    category: "management_schema_dependency_missing",
    operation: "application_detail",
    table,
    errorCode,
    httpStatus,
    migration: "20261214100000_add_application_management.sql",
  }));
}

export async function updateApplicationStatus(applicationId: string, inputStatus: unknown) {
  if (!isApplicationUuid(applicationId)) throw new ApplicationManagementError(404, "Application not found.");
  const status = parseApplicationStatus(inputStatus);
  if (!status) throw new ApplicationManagementError(400, "Choose a valid application status.");
  const { client, authorization } = await authorizedContext();

  const { data, error, status: httpStatus } = await client.rpc("admin_update_application_status", {
    p_application_id: applicationId,
    p_new_status: status,
    p_actor_id: authorization.userId,
  });
  if (error?.code === "P0002") throw new ApplicationManagementError(404, "Application not found.");
  if (error) failDatabaseRequest("application_status_update", error, httpStatus);
  return data;
}

export async function addApplicationNote(applicationId: string, inputNote: unknown) {
  if (!isApplicationUuid(applicationId)) throw new ApplicationManagementError(404, "Application not found.");
  const body = parseInternalNote(inputNote);
  if (!body) throw new ApplicationManagementError(400, "Enter an internal note of up to 5,000 characters.");
  const { client, authorization } = await authorizedContext();

  const { data: application, error: applicationError, status: httpStatus } = await client
    .from("applications")
    .select("id")
    .eq("id", applicationId)
    .maybeSingle();
  if (applicationError) failDatabaseRequest("application_note_target", applicationError, httpStatus);
  if (!application) throw new ApplicationManagementError(404, "Application not found.");

  const { error, status } = await client.from("application_admin_notes").insert({
    application_id: applicationId,
    author_id: authorization.userId,
    body,
  });
  if (error) failDatabaseRequest("application_note_insert", error, status);
}

export function statusLabel(status: ApplicationStatus) {
  return status;
}

export function trackLabel(slug: TrackSlug) {
  return learningTracks.find((track) => track.slug === slug)?.title ?? slug;
}

export type { ApplicationListFilters };
