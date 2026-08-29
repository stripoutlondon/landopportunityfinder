import { createPublicKey, verify, type JsonWebKey } from "node:crypto";
import { checkRequestLimit, logSecurity, requestCorrelationId } from "@/lib/security/request-guard";

export const OPPORTUNITY_ACCESS_COOKIE = "atlas_opportunities_access";

export const specialistRoles = ["specialist", "operator", "admin"] as const;
export const operatorRoles = ["operator", "admin"] as const;

export type AccessRole = (typeof specialistRoles)[number];
export type AccessClass = "atlas_controlled" | "lof_self_service";

export type OpportunityPrincipal = {
  subject: string;
  workspaceIds: string[];
  roles: AccessRole[];
  accessClass: AccessClass;
};

export type AccessDecision =
  | { ok: true; principal: OpportunityPrincipal; workspaceId: string }
  | {
      ok: false;
      status: 401 | 404 | 429 | 503;
      reason: "missing" | "invalid" | "forbidden" | "rate_limited" | "not_configured";
    };

type AccessConfig = {
  issuer: string;
  audience: string;
  workspaceId: string;
  jwks: { keys: JsonWebKey[] };
  nowSeconds?: number;
};

export function authorizeOpportunityRequest(
  request: Request,
  allowedRoles: readonly AccessRole[] = specialistRoles,
): AccessDecision {
  const correlationId = requestCorrelationId(request.headers);
  if (!checkRequestLimit(request.headers, "protected-opportunity", { limit: 120 })) {
    logSecurity({
      event: "opportunity_access",
      outcome: "denied",
      correlationId,
      reason: "rate_limited",
    });
    return { ok: false, status: 429, reason: "rate_limited" };
  }
  const authorization = request.headers.get("authorization");
  const bearer = authorization?.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  const cookie = readCookie(
    request.headers.get("cookie"),
    OPPORTUNITY_ACCESS_COOKIE,
  );
  return verifyOpportunityAccessToken(bearer || cookie, allowedRoles);
}

export function verifyOpportunityAccessToken(
  token: string,
  allowedRoles: readonly AccessRole[] = specialistRoles,
  configOverride?: AccessConfig,
): AccessDecision {
  const config = configOverride ?? readAccessConfig();
  if (!config) {
    return { ok: false, status: 503, reason: "not_configured" };
  }
  if (!token) {
    return { ok: false, status: 401, reason: "missing" };
  }

  try {
    const parts = token.split(".");
    if (parts.length !== 3 || token.length > 8192) {
      return { ok: false, status: 401, reason: "invalid" };
    }
    const header = decodeJson(parts[0]);
    const payload = decodeJson(parts[1]);
    if (header.alg !== "RS256" || typeof header.kid !== "string") {
      return { ok: false, status: 401, reason: "invalid" };
    }
    const key = config.jwks.keys.find(
      (candidate) => candidate.kid === header.kid && candidate.kty === "RSA",
    );
    if (!key) {
      return { ok: false, status: 401, reason: "invalid" };
    }
    const validSignature = verify(
      "RSA-SHA256",
      Buffer.from(`${parts[0]}.${parts[1]}`),
      createPublicKey({ key, format: "jwk" }),
      Buffer.from(parts[2], "base64url"),
    );
    if (!validSignature) {
      return { ok: false, status: 401, reason: "invalid" };
    }

    const now = config.nowSeconds ?? Math.floor(Date.now() / 1000);
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (
      payload.iss !== config.issuer ||
      !audiences.includes(config.audience) ||
      typeof payload.sub !== "string" ||
      !payload.sub ||
      typeof payload.exp !== "number" ||
      payload.exp <= now ||
      typeof payload.iat !== "number" ||
      payload.iat > now + 30 ||
      payload.exp <= payload.iat ||
      payload.exp - payload.iat > 300 ||
      (typeof payload.nbf === "number" && payload.nbf > now + 30)
    ) {
      return { ok: false, status: 401, reason: "invalid" };
    }

    const workspaceIds = stringArray(payload.workspace_ids);
    const roles = stringArray(payload.roles).filter(
      (role): role is AccessRole => specialistRoles.includes(role as AccessRole),
    );
    if (
      workspaceIds.length !== 1 ||
      roles.length !== 1 ||
      typeof payload.jti !== "string" ||
      !uuid(payload.jti) ||
      typeof payload.session_id !== "string" ||
      !uuid(payload.session_id) ||
      !Number.isSafeInteger(payload.entitlement_version) ||
      Number(payload.entitlement_version) < 1 ||
      !workspaceAllowed(config.workspaceId, workspaceIds, payload.access_class) ||
      !roles.some((role) => allowedRoles.includes(role))
    ) {
      return { ok: false, status: 404, reason: "forbidden" };
    }
    return {
      ok: true,
      principal: {
        subject: payload.sub,
        workspaceIds,
        roles,
        accessClass: payload.access_class === "lof_self_service"
          ? "lof_self_service"
          : "atlas_controlled",
      },
      workspaceId: workspaceIds[0],
    };
  } catch {
    return { ok: false, status: 401, reason: "invalid" };
  }
}

function workspaceAllowed(configured: string, workspaceIds: string[], accessClass: unknown) {
  if (configured === "self-service") {
    return accessClass === "lof_self_service" && workspaceIds.length === 1 && uuid(workspaceIds[0] ?? "");
  }
  return accessClass !== "lof_self_service" && workspaceIds.includes(configured);
}

function uuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function readAccessConfig(): AccessConfig | null {
  const issuer = process.env.ATLAS_OPPORTUNITIES_AUTH_ISSUER?.trim();
  const audience = process.env.ATLAS_OPPORTUNITIES_AUTH_AUDIENCE?.trim();
  const workspaceId = process.env.ATLAS_OPPORTUNITIES_WORKSPACE_ID?.trim();
  const rawJwks = process.env.ATLAS_OPPORTUNITIES_AUTH_JWKS?.trim();
  if (!issuer || !audience || !workspaceId || !rawJwks) return null;
  try {
    const jwks = JSON.parse(rawJwks) as { keys?: unknown };
    if (!Array.isArray(jwks.keys) || jwks.keys.length === 0) return null;
    return { issuer, audience, workspaceId, jwks: { keys: jwks.keys as JsonWebKey[] } };
  } catch {
    return null;
  }
}

function decodeJson(value: string | undefined): Record<string, unknown> {
  if (!value) throw new Error("Missing JWT section");
  const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Invalid JWT section");
  }
  return parsed as Record<string, unknown>;
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && !!item)
    : [];
}

function readCookie(header: string | null, name: string) {
  for (const pair of header?.split(";") ?? []) {
    const [key, ...value] = pair.trim().split("=");
    if (key === name) return decodeURIComponent(value.join("="));
  }
  return "";
}
