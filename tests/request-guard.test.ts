import assert from "node:assert/strict";
import test from "node:test";

import {
  checkRequestLimit,
  redactedSecurityLog,
  resetRequestLimitsForTest,
} from "../lib/security/request-guard";

test("request limits are isolated by purpose and reset after the window", () => {
  resetRequestLimitsForTest();
  const headers = new Headers({ "x-forwarded-for": "192.0.2.10" });
  assert.equal(checkRequestLimit(headers, "case", { limit: 2, now: 1 }), true);
  assert.equal(checkRequestLimit(headers, "case", { limit: 2, now: 2 }), true);
  assert.equal(checkRequestLimit(headers, "case", { limit: 2, now: 3 }), false);
  assert.equal(checkRequestLimit(headers, "report", { limit: 2, now: 3 }), true);
  assert.equal(
    checkRequestLimit(headers, "case", { limit: 2, windowMs: 60_000, now: 60_002 }),
    true,
  );
});

test("security logs expose only the redacted operational envelope", () => {
  const line = redactedSecurityLog({
    event: "token_denied",
    outcome: "denied",
    correlationId: "11111111-1111-4111-8111-111111111111",
    reason: "invalid_code",
  });
  assert.deepEqual(Object.keys(JSON.parse(line)).sort(), [
    "correlationId",
    "event",
    "outcome",
    "reason",
  ]);
  assert.doesNotMatch(line, /access_token|authorization|subject|workspace|secret/i);
});
