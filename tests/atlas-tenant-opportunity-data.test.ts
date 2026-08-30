import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { filterTenantOpportunities } from "../lib/atlas/tenant-opportunity-data";
import type { Opportunity } from "../lib/types";

const organisationA = "11111111-1111-4111-8111-111111111111";
const organisationB = "22222222-2222-4222-8222-222222222222";
const workspaceA = "33333333-3333-4333-8333-333333333333";
const workspaceB = "44444444-4444-4444-8444-444444444444";

test("returns only the opportunity matching both signed tenant identifiers", () => {
  const correct = row("correct", organisationA, workspaceA);
  const wrongOrganisation = row("wrong-organisation", organisationB, workspaceA);
  const wrongWorkspace = row("wrong-workspace", organisationA, workspaceB);

  const result = filterTenantOpportunities(
    [correct, wrongOrganisation, wrongWorkspace],
    { organisationId: organisationA, workspaceId: workspaceA },
  );

  assert.deepEqual(result.map((item) => item.name), ["correct"]);
  assert.equal("organisation_id" in result[0]!, false);
  assert.equal("workspace_id" in result[0]!, false);
});

test("does not infer tenant ownership from missing identifiers", () => {
  const missingOrganisation = row("missing-organisation", organisationA, workspaceA);
  const missingWorkspace = row("missing-workspace", organisationA, workspaceA);
  missingOrganisation.organisation_id = undefined as unknown as string;
  missingWorkspace.workspace_id = undefined as unknown as string;

  assert.deepEqual(
    filterTenantOpportunities([missingOrganisation, missingWorkspace], {
      organisationId: organisationA,
      workspaceId: workspaceA,
    }),
    [],
  );
});

test("binds the live GET route to the tenant-scoped table and keeps viewer read-only", () => {
  const route = readFileSync("app/api/atlas/opportunities/route.ts", "utf8");
  const loader = readFileSync("lib/atlas/tenant-opportunity-data.ts", "utf8");
  const access = readFileSync("lib/auth/opportunity-access.ts", "utf8");

  assert.match(route, /loadTenantScopedAtlasOpportunities\(verification\.scope\)/);
  assert.doesNotMatch(route, /loadAllOpportunities/);
  assert.doesNotMatch(route, /export async function (POST|PUT|PATCH|DELETE)/);
  assert.match(loader, /\.eq\("organisation_id", scope\.organisationId\)/);
  assert.match(loader, /\.eq\("workspace_id", scope\.workspaceId\)/);
  assert.doesNotMatch(access, /specialistRoles[^\n]*viewer/);
  assert.doesNotMatch(access, /operatorRoles[^\n]*viewer/);
});

test("migration requires explicit tenant ownership and denies browser roles", () => {
  const migration = [
    "supabase/migrations/20260830213539_atlas_tenant_scoped_opportunities.sql",
    "supabase/migrations/20260830214050_restrict_atlas_adapter_opportunity_grants.sql",
  ]
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");
  assert.match(migration, /organisation_id uuid not null/i);
  assert.match(migration, /workspace_id uuid not null/i);
  assert.match(migration, /enable row level security/i);
  assert.match(migration, /from public, anon, authenticated/i);
  assert.match(migration, /grant select[^;]+to service_role/i);
  assert.match(migration, /revoke all[^;]+from service_role/i);
  assert.match(migration, /for all[^;]+to anon, authenticated[^;]+using \(false\)/i);
  assert.doesNotMatch(migration, /grant (insert|update|delete)[^;]+to service_role/i);
  assert.doesNotMatch(migration, /grant [^;]+ to (anon|authenticated)/i);
});

function row(
  name: string,
  organisation_id: string,
  workspace_id: string,
): Opportunity & { organisation_id: string; workspace_id: string } {
  return {
    id: `${name}-id`,
    organisation_id,
    workspace_id,
    name,
    address: null,
    locality: null,
    postcode: null,
    latitude: null,
    longitude: null,
    area_sqm: null,
    source_type: "synthetic_preview",
    ownership_status: null,
    company_status: null,
    vacancy_signal: 0,
    planning_signal: 0,
    access_signal: 0,
    assembly_signal: 0,
    constraint_penalty: 0,
    evidence_confidence: 50,
    opportunity_score: 0,
    acquisition_route: null,
    rationale: null,
    status: "new",
    raw_evidence: { synthetic: true },
    created_at: "2026-08-30T00:00:00.000Z",
  };
}
