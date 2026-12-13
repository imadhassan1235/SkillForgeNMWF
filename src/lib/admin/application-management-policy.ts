import type { ApplicationStatus, TrackSlug } from "@/lib/supabase/database.types";

export const APPLICATION_STATUSES: readonly ApplicationStatus[] = [
  "New",
  "Under Review",
  "Shortlisted",
  "Selected",
  "Rejected",
];

export const APPLICATION_PAGE_SIZES = [10, 25, 50] as const;
export type ApplicationSort = "newest" | "oldest";

export type ApplicationListFilters = {
  search: string;
  status: ApplicationStatus | "";
  track: TrackSlug | "";
  sort: ApplicationSort;
  page: number;
  pageSize: (typeof APPLICATION_PAGE_SIZES)[number];
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_PAGE = 10_000;

function firstString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function positiveInteger(value: string | undefined, fallback: number, max: number) {
  if (!value || !/^\d+$/.test(value)) return fallback;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? Math.min(parsed, max) : fallback;
}

export function parseApplicationListFilters(
  input: Record<string, string | string[] | undefined>,
  tracks: readonly TrackSlug[],
): ApplicationListFilters {
  const rawSearch = firstString(input.q) ?? "";
  const search = rawSearch
    .replace(/[\\%_*(),:"'!]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
  const rawStatus = firstString(input.status) ?? "";
  const rawTrack = firstString(input.track) ?? "";
  const rawSort = firstString(input.sort);
  const rawPageSize = firstString(input.pageSize);
  const pageSizeNumber = rawPageSize && /^\d+$/.test(rawPageSize) ? Number(rawPageSize) : 10;

  return {
    search,
    status: APPLICATION_STATUSES.includes(rawStatus as ApplicationStatus) ? rawStatus as ApplicationStatus : "",
    track: tracks.includes(rawTrack as TrackSlug) ? rawTrack as TrackSlug : "",
    sort: rawSort === "oldest" ? "oldest" : "newest",
    page: positiveInteger(firstString(input.page), 1, MAX_PAGE),
    pageSize: APPLICATION_PAGE_SIZES.includes(pageSizeNumber as (typeof APPLICATION_PAGE_SIZES)[number])
      ? pageSizeNumber as (typeof APPLICATION_PAGE_SIZES)[number]
      : 10,
  };
}

export function isApplicationUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

export function isManagementSchemaMissingErrorCode(code: unknown): boolean {
  return code === "PGRST205" || code === "42P01";
}

export function parseApplicationStatus(value: unknown): ApplicationStatus | null {
  return typeof value === "string" && APPLICATION_STATUSES.includes(value as ApplicationStatus)
    ? value as ApplicationStatus
    : null;
}

export function parseInternalNote(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const note = value.trim();
  return note.length > 0 && note.length <= 5000 ? note : null;
}

export function getApplicationRange(filters: Pick<ApplicationListFilters, "page" | "pageSize">) {
  const from = (filters.page - 1) * filters.pageSize;
  return { from, to: from + filters.pageSize - 1 };
}
