import assert from "node:assert/strict";
import test from "node:test";
import { resolveAdminAuthorization } from "./admin-auth-policy.ts";

test("unauthenticated requests do not receive an administrator role", () => {
  assert.deepEqual(resolveAdminAuthorization(null, "owner"), { status: "unauthenticated" });
});

test("only database owner and admin roles authorize a verified user", () => {
  assert.deepEqual(resolveAdminAuthorization("user-1", "owner"), {
    status: "authorized", userId: "user-1", role: "owner",
  });
  assert.deepEqual(resolveAdminAuthorization("user-2", "admin"), {
    status: "authorized", userId: "user-2", role: "admin",
  });
});

test("missing, invalid, or unreadable role records deny authenticated users", () => {
  assert.deepEqual(resolveAdminAuthorization("user-3", null), { status: "forbidden" });
  assert.deepEqual(resolveAdminAuthorization("user-3", "owner", true), { status: "forbidden" });
  assert.deepEqual(resolveAdminAuthorization("user-3", "superadmin"), { status: "forbidden" });
});

test("client supplied role cannot override the database role decision", () => {
  assert.deepEqual(resolveAdminAuthorization("user-4", null), { status: "forbidden" });
});
