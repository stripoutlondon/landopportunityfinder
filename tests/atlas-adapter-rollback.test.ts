import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

function rollback(name: string) {
  return readFileSync(resolve("supabase", "rollback", name), "utf8");
}

test("signed-adapter rollback preserves nonces and audit evidence", () => {
  const sql = rollback(
    "20260830135359_atlas_signed_adapter_boundary.rollback.sql",
  );

  assert.match(sql, /atlas_adapter_nonces contains security evidence/);
  assert.match(sql, /atlas_adapter_audit_events contains security evidence/);
  assert.match(sql, /drop table if exists public\.atlas_adapter_audit_events/);
  assert.match(sql, /drop table if exists public\.atlas_adapter_nonces/);
  assert.doesNotMatch(sql, /drop schema/i);
});

test("tenant opportunity rollback refuses to delete records", () => {
  const sql = rollback(
    "20260830213539_atlas_tenant_scoped_opportunities.rollback.sql",
  );

  assert.match(sql, /atlas_adapter_opportunities contains records/);
  assert.match(sql, /drop table if exists public\.atlas_adapter_opportunities/);
  assert.doesNotMatch(sql, /truncate/i);
});

test("grant rollback restores only the preceding service-role access", () => {
  const sql = rollback(
    "20260830214050_restrict_atlas_adapter_opportunity_grants.rollback.sql",
  );

  assert.match(sql, /drop policy if exists atlas_adapter_opportunities_browser_deny_all/);
  assert.match(sql, /revoke all on table public\.atlas_adapter_opportunities from service_role/);
  assert.match(sql, /grant select on table public\.atlas_adapter_opportunities to service_role/);
  assert.doesNotMatch(sql, /grant .* to (anon|authenticated)/i);
});
