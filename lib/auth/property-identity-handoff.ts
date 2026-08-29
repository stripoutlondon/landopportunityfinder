import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";

export const handoffCookies = {
  state: "atlas_opportunities_handoff_state",
  verifier: "atlas_opportunities_handoff_verifier",
  returnTo: "atlas_opportunities_handoff_return_to",
} as const;

export const tokenResponseSchema = z.object({
  access_token: z.string().min(100).max(8192),
  token_type: z.literal("Bearer"),
  expires_in: z.number().int().positive().max(300),
  workspace_id: z.string().min(1).max(200),
  role: z.enum(["specialist", "operator", "admin"]),
});

export function readHandoffConfig() {
  const propertyIdentityBaseUrl = process.env.PROPERTY_IDENTITY_AUTH_BASE_URL?.trim();
  const clientId = process.env.ATLAS_OPPORTUNITIES_AUTH_CLIENT_ID?.trim();
  const clientSecret = process.env.ATLAS_OPPORTUNITIES_AUTH_CLIENT_SECRET?.trim();
  const callbackUrl = process.env.ATLAS_OPPORTUNITIES_AUTH_CALLBACK_URL?.trim();
  const workspaceId = process.env.ATLAS_OPPORTUNITIES_WORKSPACE_ID?.trim();
  const rateLimitPepper = process.env.ATLAS_OPPORTUNITIES_RATE_LIMIT_PEPPER?.trim();
  if (
    !propertyIdentityBaseUrl ||
    !clientId ||
    !clientSecret ||
    !callbackUrl ||
    !workspaceId ||
    !rateLimitPepper ||
    clientSecret.length < 32 ||
    rateLimitPepper.length < 32
  ) {
    return null;
  }
  try {
    const base = new URL(propertyIdentityBaseUrl);
    const callback = new URL(callbackUrl);
    if (!safeProtocol(base) || !safeProtocol(callback)) return null;
    return {
      propertyIdentityBaseUrl: base.toString().replace(/\/$/, ""),
      clientId,
      clientSecret,
      callbackUrl: callback.toString(),
      workspaceId,
      rateLimitPepper,
    };
  } catch {
    return null;
  }
}

export function createHandoffMaterial() {
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { state, verifier, challenge };
}

export function safeStateEqual(supplied: string, expected: string) {
  const left = Buffer.from(supplied);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function safeReturnTo(value: string | null | undefined) {
  if (!value) return "/workspace";
  if (value === "/workspace" || value === "/sources") return value;
  if (value === "/verification") return value;
  return /^\/opportunities\/[A-Za-z0-9_-]+(?:\/report)?$/.test(value)
    ? value
    : "/workspace";
}

function safeProtocol(url: URL) {
  return url.protocol === "https:" ||
    (url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname));
}
