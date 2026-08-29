import assert from "node:assert/strict";
import { generateKeyPairSync, sign, type JsonWebKey, type KeyObject } from "node:crypto";
import test from "node:test";

import {
  operatorRoles,
  specialistRoles,
  verifyOpportunityAccessToken,
} from "../lib/auth/opportunity-access";

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const publicJwk = { ...publicKey.export({ format: "jwk" }), kid: "synthetic-key-1" } as JsonWebKey;
const config = {
  issuer: "https://synthetic-issuer.invalid",
  audience: "atlas-opportunities",
  workspaceId: "workspace-authorized",
  jwks: { keys: [publicJwk] },
  nowSeconds: 2_000_000_000,
};

test("fails closed when access configuration or a token is missing", () => {
  assert.deepEqual(verifyOpportunityAccessToken("", specialistRoles), {
    ok: false,
    status: 503,
    reason: "not_configured",
  });
  assert.deepEqual(verifyOpportunityAccessToken("", specialistRoles, config), {
    ok: false,
    status: 401,
    reason: "missing",
  });
});

test("authorizes a valid specialist in the configured workspace", () => {
  const decision = verifyOpportunityAccessToken(
    token(privateKey, { workspace_ids: ["workspace-authorized"], roles: ["specialist"] }),
    specialistRoles,
    config,
  );
  assert.equal(decision.ok, true);
  if (decision.ok) assert.equal(decision.principal.subject, "synthetic-user");
});

test("accepts only explicitly self-service tokens in dynamic personal workspaces", () => {
  const selfServiceConfig = { ...config, workspaceId: "self-service" };
  const workspace = "33333333-3333-4333-8333-333333333333";
  const allowed = verifyOpportunityAccessToken(
    token(privateKey, { workspace_ids: [workspace], roles: ["admin"], access_class: "lof_self_service" }),
    specialistRoles,
    selfServiceConfig,
  );
  assert.equal(allowed.ok, true);
  if (allowed.ok) {
    assert.equal(allowed.workspaceId, workspace);
    assert.equal(allowed.principal.accessClass, "lof_self_service");
  }
  assert.equal(
    verifyOpportunityAccessToken(
      token(privateKey, { workspace_ids: [workspace], roles: ["admin"] }),
      specialistRoles,
      selfServiceConfig,
    ).ok,
    false,
  );
  assert.equal(
    verifyOpportunityAccessToken(
      token(privateKey, { workspace_ids: ["not-a-uuid"], roles: ["admin"], access_class: "lof_self_service" }),
      specialistRoles,
      selfServiceConfig,
    ).ok,
    false,
  );
});

test("hides resource existence from a valid user in another workspace", () => {
  const decision = verifyOpportunityAccessToken(
    token(privateKey, { workspace_ids: ["workspace-other"], roles: ["specialist"] }),
    specialistRoles,
    config,
  );
  assert.deepEqual(decision, { ok: false, status: 404, reason: "forbidden" });
});

test("requires the independent operator role for the verification queue", () => {
  const specialist = verifyOpportunityAccessToken(
    token(privateKey, { workspace_ids: ["workspace-authorized"], roles: ["specialist"] }),
    operatorRoles,
    config,
  );
  const operator = verifyOpportunityAccessToken(
    token(privateKey, { workspace_ids: ["workspace-authorized"], roles: ["operator"] }),
    operatorRoles,
    config,
  );
  assert.equal(specialist.ok, false);
  assert.equal(operator.ok, true);
});

test("rejects expired and tampered tokens", () => {
  const expired = token(privateKey, {
    workspace_ids: ["workspace-authorized"],
    roles: ["specialist"],
    exp: 1_999_999_999,
  });
  const valid = token(privateKey, {
    workspace_ids: ["workspace-authorized"],
    roles: ["specialist"],
  });
  const [header, payload, signature] = valid.split(".");
  const tampered = `${header}.${payload}.${signature?.startsWith("a") ? "b" : "a"}${signature?.slice(1)}`;
  assert.equal(verifyOpportunityAccessToken(expired, specialistRoles, config).ok, false);
  assert.equal(verifyOpportunityAccessToken(tampered, specialistRoles, config).ok, false);
});

test("repeated unauthorized enumeration attempts stay fail-closed", () => {
  const wrongWorkspace = token(privateKey, {
    workspace_ids: ["workspace-other"],
    roles: ["specialist"],
  });
  for (let attempt = 0; attempt < 50; attempt += 1) {
    assert.deepEqual(
      verifyOpportunityAccessToken(wrongWorkspace, specialistRoles, config),
      { ok: false, status: 404, reason: "forbidden" },
    );
  }
});

test("rejects broad, stale or overlong entitlement claims", () => {
  const multipleWorkspaces = token(privateKey, {
    workspace_ids: ["workspace-authorized", "workspace-other"],
    roles: ["specialist"],
  });
  const multipleRoles = token(privateKey, {
    workspace_ids: ["workspace-authorized"],
    roles: ["specialist", "admin"],
  });
  const staleEntitlement = token(privateKey, {
    workspace_ids: ["workspace-authorized"],
    roles: ["specialist"],
    entitlement_version: 0,
  });
  const overlong = token(privateKey, {
    workspace_ids: ["workspace-authorized"],
    roles: ["specialist"],
    exp: 2_000_000_301,
  });
  for (const candidate of [
    multipleWorkspaces,
    multipleRoles,
    staleEntitlement,
    overlong,
  ]) {
    assert.equal(
      verifyOpportunityAccessToken(candidate, specialistRoles, config).ok,
      false,
    );
  }
});

function token(
  key: KeyObject,
  claims: {
    workspace_ids: string[];
    roles: string[];
    exp?: number;
    entitlement_version?: number;
    access_class?: string;
  },
) {
  const header = encode({ alg: "RS256", typ: "JWT", kid: "synthetic-key-1" });
  const payload = encode({
    iss: config.issuer,
    aud: config.audience,
    sub: "synthetic-user",
    iat: 2_000_000_000,
    exp: claims.exp ?? 2_000_000_300,
    nbf: 1_999_999_995,
    jti: "11111111-1111-4111-8111-111111111111",
    session_id: "22222222-2222-4222-8222-222222222222",
    workspace_ids: claims.workspace_ids,
    roles: claims.roles,
    entitlement_version: claims.entitlement_version ?? 7,
    ...(claims.access_class ? { access_class: claims.access_class } : {}),
  });
  const signature = sign("RSA-SHA256", Buffer.from(`${header}.${payload}`), key).toString("base64url");
  return `${header}.${payload}.${signature}`;
}

function encode(value: unknown) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}
