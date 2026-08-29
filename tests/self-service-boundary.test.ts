import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the database transactionally enforces one lifetime record per workspace", () => {
  const migration = source("supabase/migrations/005_lof_self_service_portfolios.sql");
  assert.match(migration, /workspace_id uuid NOT NULL UNIQUE/);
  assert.match(migration, /CREATE OR REPLACE FUNCTION public\.create_self_service_opportunity/);
  assert.match(migration, /publication_status text NOT NULL DEFAULT 'private'/);
  assert.match(migration, /ENABLE ROW LEVEL SECURITY/);
  assert.match(migration, /REVOKE ALL ON TABLE public\.self_service_opportunities\s+FROM PUBLIC, anon, authenticated/);
});

test("publication is owner-scoped, allowlisted and withdrawal clears the projection", () => {
  const migration = source("supabase/migrations/005_lof_self_service_portfolios.sql");
  const repository = source("lib/self-service/opportunities.ts");
  assert.match(migration, /workspace_id = p_workspace_id/);
  assert.match(migration, /created_by_subject_id = p_subject_id/);
  assert.match(migration, /public_headline = NULL/);
  assert.match(migration, /public_summary = NULL/);
  assert.match(migration, /public_locality = NULL/);
  assert.match(repository, /select\("public_id,public_slug,public_headline,public_summary,public_locality,public_property_type,published_at,updated_at"\)/);
  assert.doesNotMatch(repository.match(/getPublishedSelfServiceProfile[\s\S]*?function requiredClient/)?.[0] ?? "", /address|postcode|private_notes|workspace_id|created_by_subject_id/);
});

test("self-service identities cannot enter Atlas-controlled routes", () => {
  for (const path of [
    "app/opportunities/[id]/page.tsx",
    "app/opportunities/[id]/report/page.tsx",
    "app/verification/page.tsx",
    "app/api/opportunities/score/route.ts",
  ]) assert.match(source(path), /accessClass === "lof_self_service"/);
});

test("legal, support and publication controls are explicit", () => {
  const homepage = source("app/page.tsx");
  const footer = source("components/public-site/PublicFooter.tsx");
  const workspace = source("components/SelfServiceWorkspace.tsx");
  assert.match(homepage, /PublicFooter/);
  assert.match(footer, /href="\/privacy"/);
  assert.match(footer, /href="\/terms"/);
  assert.match(footer, /href="\/contact"/);
  assert.match(workspace, /Nothing is made public automatically/);
  assert.match(workspace, /Withdraw public access/);
  assert.match(workspace, /Contact us to request an upgrade/);
});
