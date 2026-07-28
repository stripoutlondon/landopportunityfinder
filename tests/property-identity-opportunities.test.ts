import assert from "node:assert/strict";
import test from "node:test";

import { buildPropertyIdentityOpportunityFeed } from "../lib/atlas/property-identity-opportunities";
import type { Opportunity } from "../lib/types";

const baseOpportunity: Opportunity = {
  id: "opportunity-1",
  name: "Former industrial yard",
  address: "1 Station Road",
  locality: "Borehamwood",
  postcode: "WD6 1AA",
  latitude: 51.66,
  longitude: -0.27,
  area_sqm: 8200,
  source_type: "brownfield",
  ownership_status: "Not owned by a public authority",
  company_status: null,
  vacancy_signal: 75,
  planning_signal: 60,
  access_signal: 50,
  assembly_signal: 45,
  constraint_penalty: 0,
  evidence_confidence: 80,
  opportunity_score: 78,
  acquisition_route: null,
  rationale: null,
  status: "lead",
  raw_evidence: {
    "planning-permission-status": "Not permissioned",
    "maximum-net-dwellings": "28",
  },
  created_at: "2026-07-01T10:00:00.000Z",
};

test("projects safe acquisition intelligence for Property Identity", () => {
  const [projection] = buildPropertyIdentityOpportunityFeed([baseOpportunity]);

  assert.equal(projection.opportunityId, "opportunity-1");
  assert.equal(projection.ownershipGroup, "private");
  assert.equal(projection.planningGroup, "unpermissioned");
  assert.equal(projection.maximumDwellings, 28);
  assert.ok(projection.verificationScore >= 0);
  assert.ok(!("proprietorName" in projection));
  assert.ok(!("companyNumber" in projection));
  assert.ok(!("titleNumber" in projection));
});

test("filters discovery prospects and excludes owned or archived records", () => {
  const results = buildPropertyIdentityOpportunityFeed(
    [
      baseOpportunity,
      { ...baseOpportunity, id: "owned", status: "owned" },
      {
        ...baseOpportunity,
        id: "monitor",
        name: "Bushey car park",
        locality: "Bushey",
      },
    ],
    { query: "Borehamwood", planning: "unpermissioned" },
  );

  assert.deepEqual(
    results.map((opportunity) => opportunity.opportunityId),
    ["opportunity-1"],
  );
});
