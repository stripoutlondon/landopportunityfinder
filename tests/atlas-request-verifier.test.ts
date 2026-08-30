import assert from "node:assert/strict";
import { createHash, createHmac, randomUUID } from "node:crypto";
import test from "node:test";

import { verifyAtlasRequest } from "../lib/atlas/atlas-request-verifier";

const secret = "atlas-lof-test-signing-secret-that-is-at-least-32-bytes";
const now = Date.parse("2026-08-30T12:00:00.000Z");
const scope = {
  audience: "lof-private-api",
  subjectId: "owner-subject",
  organisationId: "11111111-1111-4111-8111-111111111111",
  workspaceId: "22222222-2222-4222-8222-222222222222",
  entitlementId: "33333333-3333-4333-8333-333333333333",
  entitlementVersion: 7,
  role: "specialist",
} as const;

function signedRequest(overrides: { timestamp?: string; nonce?: string; scope?: unknown; signature?: string } = {}) {
  const timestamp = overrides.timestamp ?? String(now / 1000);
  const nonce = overrides.nonce ?? randomUUID();
  const scopeBody = JSON.stringify(overrides.scope ?? scope);
  const scopeHash = createHash("sha256").update(scopeBody).digest("hex");
  const canonical = ["GET", "/api/atlas/opportunities?limit=10", timestamp, nonce, scopeHash].join("\n");
  const signature = overrides.signature ?? createHmac("sha256", secret).update(canonical).digest("base64url");
  return new Request("https://lof.example.test/api/atlas/opportunities?limit=10", { headers: {
    "x-atlas-request-timestamp": timestamp,
    "x-atlas-request-nonce": nonce,
    "x-atlas-scope": Buffer.from(scopeBody).toString("base64url"),
    "x-atlas-signature": `v1=${signature}`,
  } });
}

test("accepts one correctly signed, audience-bound request", async () => {
  const result = await verifyAtlasRequest(signedRequest(), { now, secret, claimNonce: async () => true, audit: async () => undefined });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.scope.entitlementVersion, 7);
});

test("accepts an explicitly entitled viewer for the read-only feed", async () => {
  const result = await verifyAtlasRequest(
    signedRequest({ scope: { ...scope, role: "viewer" } }),
    {
      now,
      secret,
      claimNonce: async () => true,
      audit: async () => undefined,
    },
  );
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.scope.role, "viewer");
});

test("fails closed for bad signature, expired time, wrong audience and replay", async () => {
  const options = { now, secret, claimNonce: async () => true, audit: async () => undefined };
  assert.equal((await verifyAtlasRequest(new Request("https://lof.example/api/atlas/opportunities"), options)).ok, false);
  assert.equal((await verifyAtlasRequest(signedRequest({ signature: "invalid" }), options)).ok, false);
  assert.equal((await verifyAtlasRequest(signedRequest({ timestamp: String(now / 1000 - 61) }), options)).ok, false);
  assert.equal((await verifyAtlasRequest(signedRequest({ scope: { ...scope, audience: "wrong" } }), options)).ok, false);
  const { role: _role, ...missingRole } = scope;
  assert.equal((await verifyAtlasRequest(signedRequest({ scope: missingRole }), options)).ok, false);
  assert.equal((await verifyAtlasRequest(signedRequest(), { ...options, claimNonce: async () => false })).ok, false);
});

test("fails closed when the server-side verifier is not configured", async () => {
  const result = await verifyAtlasRequest(signedRequest(), { now, secret: "", claimNonce: async () => true, audit: async () => undefined });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.status, 503);
});
