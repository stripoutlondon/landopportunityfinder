import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import fixture from "../contracts/fixtures/property-match-v1.json" with { type: "json" };
import { buildPropertyMatchResponse } from "../lib/contracts/property-match";
import { syntheticPreviewEnabled } from "../lib/atlas/specialist-data";
import type { Opportunity } from "../lib/types";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the public page has no case query, enumeration, or restricted-data component", () => {
  const page = source("app/page.tsx");
  assert.doesNotMatch(page, /getSupabaseAdmin|OpportunityExplorer|\/opportunities\//);
  assert.doesNotMatch(page, /proprietor_name|title_number|company_number|raw_evidence/);
});

test("every specialist page authorizes before loading case data", () => {
  for (const path of [
    "app/opportunities/[id]/page.tsx",
    "app/opportunities/[id]/report/page.tsx",
    "app/verification/page.tsx",
  ]) {
    const page = source(path);
    const authorization = page.indexOf("const access = await authorizeOpportunityPage");
    const dataLoad = Math.max(
      page.indexOf("await loadSpecialistCase"),
      page.indexOf("await loadVerificationQueueData"),
    );
    assert.ok(authorization >= 0 && dataLoad > authorization);
  }
});

test("crawler and cache controls cover all restricted surfaces", () => {
  const config = source("next.config.ts");
  const robots = source("app/robots.ts");
  assert.match(config, /private, no-store/);
  assert.match(config, /noindex, nofollow, noarchive, nosnippet/);
  assert.match(robots, /\/opportunities/);
  assert.match(robots, /\/verification/);
  assert.match(robots, /\/auth/);
  assert.doesNotMatch(robots, /synthetic-security-case/);
});

test("the operational source registry API fails closed for anonymous and self-service access", () => {
  const route = source("app/api/sources/route.ts");
  assert.match(route, /authorizeOpportunityRequest\(request\)/);
  assert.match(route, /access\.principal\.accessClass === "lof_self_service"/);
  assert.match(route, /status: 404/);
  assert.match(route, /private, no-store/);
});

test("property-match.v1 is an allowlisted projection", () => {
  const candidate: Opportunity = {
    id: "synthetic-security-case-001",
    name: "Synthetic workspace-only yard",
    address: "1 Synthetic Test Yard",
    locality: "Borehamwood",
    postcode: "WD6 0ZZ",
    latitude: 51.66,
    longitude: -0.27,
    area_sqm: 900,
    source_type: "synthetic_preview",
    ownership_status: "registered corporate",
    proprietor_name: "Must Not Leave Producer",
    company_number: "00000000",
    company_status: "active",
    title_number: "SYNTHETIC-TITLE-001",
    vacancy_signal: 70,
    planning_signal: 62,
    access_signal: 74,
    assembly_signal: 55,
    constraint_penalty: 20,
    evidence_confidence: 65,
    opportunity_score: 71,
    acquisition_route: "Must not leave producer",
    rationale: "Must not leave producer",
    status: "new",
    raw_evidence: { secret: true },
    created_at: "2026-08-20T12:00:00.000Z",
  };
  const result = buildPropertyMatchResponse({
    requestedAddress: candidate.address ?? "",
    requestedPostcode: candidate.postcode ?? "",
    candidates: [candidate],
    evidenceCounts: new Map([[candidate.id, 1]]),
    checkedAt: "2026-08-20T12:05:00.000Z",
  });
  assert.equal(result.schemaVersion, "property-match.v1");
  assert.deepEqual(result, fixture.matched);
  const serialized = JSON.stringify(result);
  for (const prohibited of [
    "proprietor",
    "titleNumber",
    "companyNumber",
    "rawEvidence",
    "acquisitionRoute",
    "rationale",
    "latitude",
    "longitude",
  ]) assert.doesNotMatch(serialized, new RegExp(prohibited, "i"));
});

test("the shared fixture covers ambiguity, no-match, unavailable, unauthorized, and stale states", () => {
  assert.equal(fixture.ambiguous.matches.length, 2);
  assert.equal(fixture.noMatch.matches.length, 0);
  assert.equal(fixture.unavailable.available, false);
  assert.equal(fixture.unauthorized.status, 401);
  assert.ok(fixture.stale.matches[0].evidenceGapCodes.includes("source_refresh_required"));
});

test("synthetic records cannot activate in production", () => {
  const previous = {
    flag: process.env.ATLAS_OPPORTUNITIES_SYNTHETIC_PREVIEW,
    vercel: process.env.VERCEL_ENV,
    runtime: process.env.ATLAS_OPPORTUNITIES_RUNTIME_ENV,
  };
  try {
    process.env.ATLAS_OPPORTUNITIES_SYNTHETIC_PREVIEW = "synthetic-security-v1";
    process.env.VERCEL_ENV = "production";
    delete process.env.ATLAS_OPPORTUNITIES_RUNTIME_ENV;
    assert.equal(syntheticPreviewEnabled(), false);
    process.env.VERCEL_ENV = "preview";
    assert.equal(syntheticPreviewEnabled(), true);
  } finally {
    restore("ATLAS_OPPORTUNITIES_SYNTHETIC_PREVIEW", previous.flag);
    restore("VERCEL_ENV", previous.vercel);
    restore("ATLAS_OPPORTUNITIES_RUNTIME_ENV", previous.runtime);
  }
});

function restore(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}
