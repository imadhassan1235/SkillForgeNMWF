import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { readSmallUrlEncodedForm } from "./read-small-form.ts";
import {
  APPLICATION_STATUSES,
  getApplicationRange,
  isApplicationUuid,
  isManagementSchemaMissingErrorCode,
  parseApplicationListFilters,
  parseApplicationStatus,
  parseInternalNote,
} from "./application-management-policy.ts";

const tracks = ["web-development", "ai-data-science", "ai-automation-agents", "ui-ux-design", "digital-marketing-seo"];
const migration = readFileSync(fileURLToPath(new URL("../../../supabase/migrations/20261214100000_add_application_management.sql", import.meta.url)), "utf8");

test("application list filters accept only known statuses, tracks, sort order, and page sizes", () => {
  const filters = parseApplicationListFilters({
    status: "Shortlisted",
    track: "ui-ux-design",
    sort: "oldest",
    page: "4",
    pageSize: "25",
  }, tracks);
  assert.deepEqual(filters, {
    search: "",
    status: "Shortlisted",
    track: "ui-ux-design",
    sort: "oldest",
    page: 4,
    pageSize: 25,
  });

  const invalid = parseApplicationListFilters({ status: "Approved", track: "other", sort: "created_at", page: "-9", pageSize: "99999" }, tracks);
  assert.equal(invalid.status, "");
  assert.equal(invalid.track, "");
  assert.equal(invalid.sort, "newest");
  assert.equal(invalid.page, 1);
  assert.equal(invalid.pageSize, 10);
});

test("search is length-limited and strips PostgREST filter separators", () => {
  const filters = parseApplicationListFilters({ q: "  Morgan,(status.eq.Selected)!  " }, tracks);
  assert.equal(filters.search, "Morgan status.eq.Selected");
  assert.ok(filters.search.length <= 100);
  assert.doesNotMatch(filters.search, /[,()]/);
});

test("pagination ranges are bounded by the validated page and page size", () => {
  assert.deepEqual(getApplicationRange({ page: 3, pageSize: 25 }), { from: 50, to: 74 });
  const filters = parseApplicationListFilters({ page: "999999999999999999999", pageSize: "50" }, tracks);
  assert.ok(filters.page <= 100_000);
});

test("only existing database statuses are accepted for a status update", () => {
  assert.deepEqual(APPLICATION_STATUSES, ["New", "Under Review", "Shortlisted", "Selected", "Rejected"]);
  assert.equal(parseApplicationStatus("Selected"), "Selected");
  assert.equal(parseApplicationStatus("Approved"), null);
  assert.equal(parseApplicationStatus({ status: "Rejected" }), null);
});

test("application detail IDs must be UUIDs before a database lookup", () => {
  assert.equal(isApplicationUuid("b33b9110-7a80-4a30-8d77-9b4cbba9c839"), true);
  assert.equal(isApplicationUuid("SF-20261214-ABC"), false);
  assert.equal(isApplicationUuid("../../admin"), false);
});

test("recognizes missing PostgREST or PostgreSQL management tables without inspecting error messages", () => {
  assert.equal(isManagementSchemaMissingErrorCode("PGRST205"), true);
  assert.equal(isManagementSchemaMissingErrorCode("42P01"), true);
  assert.equal(isManagementSchemaMissingErrorCode("42501"), false);
  assert.equal(isManagementSchemaMissingErrorCode(undefined), false);
});

test("internal notes are required, trimmed, and size limited", () => {
  assert.equal(parseInternalNote("  Reviewed documents.  "), "Reviewed documents.");
  assert.equal(parseInternalNote(" \n "), null);
  assert.equal(parseInternalNote("x".repeat(5001)), null);
  assert.equal(parseInternalNote({ body: "private" }), null);
});

test("admin action form parsing rejects other content types and enforces body byte limits", async () => {
  const accepted = await readSmallUrlEncodedForm(new Request("https://skillforge.test/action", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ note: "Private review note" }),
  }), 100);
  assert.equal(accepted?.get("note"), "Private review note");

  const rejectedType = await readSmallUrlEncodedForm(new Request("https://skillforge.test/action", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{}",
  }), 100);
  assert.equal(rejectedType, null);

  const rejectedSize = await readSmallUrlEncodedForm(new Request("https://skillforge.test/action", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ note: "x".repeat(500) }),
  }), 100);
  assert.equal(rejectedSize, null);
});

test("status update migration keeps status and audit insert in one locked database function", () => {
  const functionSql = migration.match(/create function public\.admin_update_application_status[\s\S]*?as \$\$([\s\S]*?)\$\$;/i)?.[1];
  assert.ok(functionSql, "status update function should exist");
  assert.match(functionSql, /for update/i);
  assert.match(functionSql, /update public\.applications/i);
  assert.match(functionSql, /insert into public\.application_status_history/i);
  assert.match(functionSql, /if current_status = p_new_status then\s+return false;/i);
  assert.match(functionSql, /return true;/i);
  assert.ok(functionSql.indexOf("update public.applications") < functionSql.indexOf("insert into public.application_status_history"));
  assert.match(migration, /grant execute on function public\.admin_update_application_status[\s\S]*to service_role/i);
});

test("notes and history have RLS and no browser grants or policies", () => {
  assert.match(migration, /alter table public\.application_admin_notes enable row level security/i);
  assert.match(migration, /alter table public\.application_status_history enable row level security/i);
  assert.match(migration, /revoke all on table public\.application_admin_notes from public, anon, authenticated, service_role/i);
  assert.match(migration, /revoke all on table public\.application_status_history from public, anon, authenticated, service_role/i);
  assert.match(migration, /grant select, insert on table public\.application_admin_notes to service_role/i);
  assert.match(migration, /grant select on table public\.application_status_history to service_role/i);
  assert.doesNotMatch(migration, /create policy/i);
});
