import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";

import { z } from "zod";

import { getSupabaseAdmin } from "@/lib/supabase";

const scopeSchema = z.object({
  audience: z.literal("lof-private-api"),
  subjectId: z.string().min(1).max(200),
  organisationId: z.string().uuid(),
  workspaceId: z.string().uuid(),
  entitlementId: z.string().uuid(),
  entitlementVersion: z.number().int().positive(),
  role: z.enum(["viewer", "specialist", "operator", "admin"]),
});

export type AtlasAdapterScope = z.infer<typeof scopeSchema>;

type VerificationOptions = {
  now?: number;
  secret?: string;
  claimNonce?: (input: { nonceHash: string; scopeHash: string; expiresAt: string }) => Promise<boolean>;
  audit?: (input: AuditInput) => Promise<void>;
};

type AuditInput = {
  correlationId: string;
  outcome: "allowed" | "denied" | "failed";
  reasonCode: string;
  scope?: AtlasAdapterScope;
};

export type AtlasRequestVerification =
  | { ok: true; scope: AtlasAdapterScope; correlationId: string }
  | { ok: false; status: 401 | 503; correlationId: string; reason: string };

export async function verifyAtlasRequest(
  request: Request,
  options: VerificationOptions = {},
): Promise<AtlasRequestVerification> {
  const correlationId = request.headers.get("x-correlation-id")?.trim() || randomUUID();
  const secret = options.secret ?? process.env.LOF_ATLAS_ADAPTER_SIGNING_SECRET?.trim();
  const now = options.now ?? Date.now();
  const audit = options.audit ?? recordAudit;
  const deny = async (reason: string, status: 401 | 503 = 401, scope?: AtlasAdapterScope) => {
    await audit({ correlationId, outcome: status === 503 ? "failed" : "denied", reasonCode: reason, scope });
    return { ok: false, status, correlationId, reason } as const;
  };
  if (!secret || secret.length < 32) return deny("adapter_not_configured", 503);

  const timestamp = request.headers.get("x-atlas-request-timestamp")?.trim() ?? "";
  const nonce = request.headers.get("x-atlas-request-nonce")?.trim() ?? "";
  const encodedScope = request.headers.get("x-atlas-scope")?.trim() ?? "";
  const suppliedSignature = request.headers.get("x-atlas-signature")?.trim() ?? "";
  if (!/^\d{10}$/.test(timestamp) || !/^[0-9a-f-]{36}$/i.test(nonce) || !encodedScope || !suppliedSignature.startsWith("v1=")) {
    return deny("malformed_request");
  }
  const requestTime = Number(timestamp) * 1000;
  if (Math.abs(now - requestTime) > 60_000) return deny("expired_request");

  let scopeBody: string;
  let scope: AtlasAdapterScope;
  try {
    scopeBody = Buffer.from(encodedScope, "base64url").toString("utf8");
    scope = scopeSchema.parse(JSON.parse(scopeBody));
  } catch {
    return deny("invalid_scope");
  }
  const url = new URL(request.url);
  const scopeHash = createHash("sha256").update(scopeBody).digest("hex");
  const canonical = [request.method.toUpperCase(), `${url.pathname}${url.search}`, timestamp, nonce, scopeHash].join("\n");
  const expected = createHmac("sha256", secret).update(canonical).digest();
  let supplied: Buffer;
  try {
    supplied = Buffer.from(suppliedSignature.slice(3), "base64url");
  } catch {
    return deny("invalid_signature", 401, scope);
  }
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return deny("invalid_signature", 401, scope);
  }

  const nonceHash = createHash("sha256").update(nonce).digest("hex");
  const claimNonce = options.claimNonce ?? claimDatabaseNonce;
  if (!(await claimNonce({ nonceHash, scopeHash, expiresAt: new Date(requestTime + 120_000).toISOString() }))) {
    return deny("replayed_request", 401, scope);
  }
  await audit({ correlationId, outcome: "allowed", reasonCode: "signed_scope_accepted", scope });
  return { ok: true, scope, correlationId };
}

async function claimDatabaseNonce(input: { nonceHash: string; scopeHash: string; expiresAt: string }) {
  const client = getSupabaseAdmin();
  if (!client) return false;
  const { error } = await client.from("atlas_adapter_nonces").insert({
    nonce_hash: input.nonceHash,
    scope_hash: input.scopeHash,
    expires_at: input.expiresAt,
  });
  return !error;
}

async function recordAudit(input: AuditInput) {
  const client = getSupabaseAdmin();
  if (!client) return;
  await client.from("atlas_adapter_audit_events").insert({
    correlation_id: input.correlationId,
    outcome: input.outcome,
    reason_code: input.reasonCode,
    subject_hash: input.scope ? createHash("sha256").update(input.scope.subjectId).digest("hex") : null,
    organisation_id: input.scope?.organisationId,
    workspace_id: input.scope?.workspaceId,
    entitlement_id: input.scope?.entitlementId,
    entitlement_version: input.scope?.entitlementVersion,
  });
}
