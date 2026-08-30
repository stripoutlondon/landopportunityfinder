import assert from "node:assert/strict";
import test from "node:test";

import {
  createHandoffMaterial,
  safeReturnTo,
  safeStateEqual,
  tokenResponseSchema,
} from "../lib/auth/property-identity-handoff";

test("handoff material uses S256-compatible, unpredictable values", () => {
  const first = createHandoffMaterial();
  const second = createHandoffMaterial();
  assert.match(first.state, /^[A-Za-z0-9_-]{43}$/);
  assert.match(first.verifier, /^[A-Za-z0-9_-]{43}$/);
  assert.match(first.challenge, /^[A-Za-z0-9_-]{43}$/);
  assert.notEqual(first.state, second.state);
  assert.equal(safeStateEqual(first.state, first.state), true);
  assert.equal(safeStateEqual(first.state, second.state), false);
});

test("handoff return paths cannot leave protected LOF routes", () => {
  assert.equal(safeReturnTo("/verification"), "/verification");
  assert.equal(safeReturnTo("/opportunities/case-1"), "/opportunities/case-1");
  assert.equal(
    safeReturnTo("/opportunities/case-1/report"),
    "/opportunities/case-1/report",
  );
  assert.equal(safeReturnTo("https://attacker.invalid"), "/");
  assert.equal(safeReturnTo("//attacker.invalid"), "/");
  assert.equal(safeReturnTo("/api/opportunities/score"), "/");
});

test("token exchange responses are bounded to five minutes and known roles", () => {
  const base = {
    access_token: "x".repeat(200),
    token_type: "Bearer",
    expires_in: 300,
    workspace_id: "workspace-1",
    role: "specialist",
  };
  assert.equal(tokenResponseSchema.safeParse(base).success, true);
  assert.equal(
    tokenResponseSchema.safeParse({ ...base, expires_in: 301 }).success,
    false,
  );
  assert.equal(
    tokenResponseSchema.safeParse({ ...base, role: "viewer" }).success,
    true,
  );
  assert.equal(
    tokenResponseSchema.safeParse({ ...base, role: "unknown" }).success,
    false,
  );
});
