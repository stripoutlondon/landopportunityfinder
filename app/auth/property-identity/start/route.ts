import { NextResponse } from "next/server";

import {
  AUTHENTICATION_MAINTENANCE,
  authenticationMaintenanceResponse,
} from "@/lib/auth/authentication-maintenance";
import {
  createHandoffMaterial,
  handoffCookies,
  readHandoffConfig,
  safeReturnTo,
} from "@/lib/auth/property-identity-handoff";
import {
  checkRequestLimit,
  logSecurity,
  requestCorrelationId,
} from "@/lib/security/request-guard";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  if (AUTHENTICATION_MAINTENANCE) return authenticationMaintenanceResponse();

  const correlationId = requestCorrelationId(request.headers);
  if (!checkRequestLimit(request.headers, "handoff-start", { limit: 20, windowMs: 600_000 })) {
    logSecurity({
      event: "handoff_start",
      outcome: "denied",
      correlationId,
      reason: "rate_limited",
    });
    return privateJson("Too many requests", 429, correlationId);
  }

  const config = readHandoffConfig();
  if (!config) return privateJson("Opportunity sign-in is not configured", 503, correlationId);
  const current = new URL(request.url);
  if (current.origin !== new URL(config.callbackUrl).origin) {
    return privateJson("Opportunity sign-in is unavailable", 400, correlationId);
  }

  const { state, verifier, challenge } = createHandoffMaterial();
  const returnTo = safeReturnTo(current.searchParams.get("returnTo"));
  const authorize = new URL(
    "/api/atlas/opportunities/authorize",
    config.propertyIdentityBaseUrl,
  );
  authorize.searchParams.set("client_id", config.clientId);
  authorize.searchParams.set("redirect_uri", config.callbackUrl);
  authorize.searchParams.set("workspace_id", config.workspaceId);
  authorize.searchParams.set("code_challenge", challenge);
  authorize.searchParams.set("code_challenge_method", "S256");
  authorize.searchParams.set("state", state);

  const response = NextResponse.redirect(authorize, 303);
  const secure = current.protocol === "https:";
  const cookieOptions = {
    httpOnly: true,
    maxAge: 300,
    path: "/auth/property-identity",
    sameSite: "lax" as const,
    secure,
  };
  response.cookies.set(handoffCookies.state, state, cookieOptions);
  response.cookies.set(handoffCookies.verifier, verifier, cookieOptions);
  response.cookies.set(handoffCookies.returnTo, returnTo, cookieOptions);
  setPrivateHeaders(response, correlationId);
  logSecurity({ event: "handoff_start", outcome: "allowed", correlationId });
  return response;
}

function privateJson(message: string, status: number, correlationId: string) {
  const response = NextResponse.json({ error: message }, { status });
  setPrivateHeaders(response, correlationId);
  return response;
}

function setPrivateHeaders(response: NextResponse, correlationId: string) {
  response.headers.set("cache-control", "private, no-store, max-age=0");
  response.headers.set("referrer-policy", "no-referrer");
  response.headers.set("x-correlation-id", correlationId);
  response.headers.set("x-robots-tag", "noindex, nofollow, noarchive, nosnippet");
}
