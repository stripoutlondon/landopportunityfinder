import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const migration = readFileSync("supabase/migrations/20260830135359_atlas_signed_adapter_boundary.sql", "utf8");

test("keeps replay and audit records private and redacted", () => {
  assert.match(migration, /atlas_adapter_nonces/);
  assert.match(migration, /atlas_adapter_audit_events/);
  assert.equal((migration.match(/enable row level security/g) ?? []).length, 2);
  assert.doesNotMatch(migration, /grant .+ to (anon|authenticated)/i);
  assert.match(migration, /subject_hash/);
  assert.doesNotMatch(migration, /property_facts|request_body|signing_secret/);
});
