import assert from "node:assert/strict";
import test from "node:test";

import { pilotRequestSchema, toPilotRequestRow } from "../lib/atlas/pilot-request";

const validRequest = {
  name: "Alex Morgan",
  email: "Alex@Example.com",
  company: "Example Developments",
  role: "Acquisitions Director",
  teamSize: "2-5" as const,
  acquisitionFocus: "residential-development" as const,
  targetAreas: "Hertsmere and Watford",
  monthlyReviews: "6-20" as const,
  objective: "Identify underused sites with credible evidence for residential development.",
  consent: true as const,
  website: "",
};

test("accepts a qualified founding-pilot application and builds a private CRM row", () => {
  const parsed = pilotRequestSchema.parse(validRequest);
  const row = toPilotRequestRow(parsed);

  assert.equal(row.work_email, "alex@example.com");
  assert.equal(row.company_name, "Example Developments");
  assert.equal(row.status, "new");
  assert.equal(row.source, "atlas-founding-pilot-page");
});

test("rejects bots, invalid emails and applications without contact consent", () => {
  const result = pilotRequestSchema.safeParse({
    ...validRequest,
    email: "not-an-email",
    consent: false,
    website: "https://spam.example",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    const fields = result.error.flatten().fieldErrors;
    assert.ok(fields.email);
    assert.ok(fields.consent);
    assert.ok(fields.website);
  }
});

test("requires enough context to qualify the acquisition objective", () => {
  const result = pilotRequestSchema.safeParse({
    ...validRequest,
    objective: "More leads",
  });

  assert.equal(result.success, false);
  if (!result.success) assert.ok(result.error.flatten().fieldErrors.objective);
});
