import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import {
  AUTHENTICATION_MAINTENANCE,
  authenticationMaintenanceResponse,
} from "@/lib/auth/authentication-maintenance";
import { OPPORTUNITY_ACCESS_COOKIE } from "@/lib/auth/opportunity-access";
import {
  handoffCookies,
  readHandoffConfig,
  safeReturnTo,
  safeStateEqual,
  tokenResponseSchema,
} from "@/lib/auth/property-identity-handoff";
import {
  checkRequestLimit,
  logSecurity,
  requestCorrelationId,
} from "@/lib/security/request-guard";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const callbackSchema = z.object({
  code: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  state: z.string().regex(/^[A-Za-z0-9_-]{32,128}$/),
});

export async function GET(request: Request) {
  if (AUTHENTICATION_MAINTENANCE) return authenticationMaintenanceResponse();

  const correlationId = requestCorrelationId(request.headers);
  const cookieStore = await cookies();
  const returnTo = safeReturnTo(cookieStore.get(handoffCookies.returnTo)?.value);
  if (!checkRequestLimit(request.headers, "handoff-callback", { limit: 30, windowMs: 600_000 })) {
    return failure(request, returnTo, correlationId, "rate_limited");
  }

  const config = readHandoffConfig();
  if (!config) return failure(request, returnTo, correlationId, "not_configured");
  const current = new URL(request.url);
  if (current.origin !== new URL(config.callbackUrl).origin) {
    return failure(request, returnTo, correlationId, "origin_mismatch");
  }
  const parsed = callbackSchema.safeParse(Object.fromEntries(current.searchParams));
  const expectedState = cookieStore.get(handoffCookies.state)?.value ?? "";
  const verifier = cookieStore.get(handoffCookies.verifier)?.value ?? "";
  if (
    !parsed.success ||
    !expectedState ||
    !verifier ||
    !safeStateEqual(parsed.data.state, expectedState)
  ) {
    return failure(request, returnTo, correlationId, "state_invalid");
  }

  try {
    const tokenResponse = await fetch(
      new URL("/api/atlas/opportunities/token", config.propertyIdentityBaseUrl),
      {
        method: "POST",
        headers: {
          accept: "application/json",
          authorization: `Bearer ${config.clientSecret}`,
          "content-type": "application/json",
          "x-correlation-id": correlationId,
          ...(process.env.PROPERTY_IDENTITY_VERCEL_PROTECTION_BYPASS?.trim()
            ? {
                "x-vercel-protection-bypass":
                  process.env.PROPERTY_IDENTITY_VERCEL_PROTECTION_BYPASS.trim(),
              }
            : {}),
        },
        body: JSON.stringify({
          grant_type: "authorization_code",
          client_id: config.clientId,
          redirect_uri: config.callbackUrl,
          code: parsed.data.code,
          code_verifier: verifier,
        }),
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8_000),
      },
    );
    if (!tokenResponse.ok) {
      return failure(request, returnTo, correlationId, "exchange_denied");
    }
    const token = tokenResponseSchema.safeParse(await tokenResponse.json());
    if (!token.success || !workspaceMatches(config.workspaceId, token.data.workspace_id)) {
      return failure(request, returnTo, correlationId, "token_invalid");
    }

    const response = NextResponse.redirect(new URL(returnTo, request.url), 303);
    clearHandoffCookies(response, current.protocol === "https:");
    response.cookies.set(OPPORTUNITY_ACCESS_COOKIE, token.data.access_token, {
      httpOnly: true,
      maxAge: Math.min(token.data.expires_in, 300),
      path: "/",
      sameSite: "lax",
      secure: current.protocol === "https:",
    });
    setPrivateHeaders(response, correlationId);
    logSecurity({ event: "handoff_complete", outcome: "allowed", correlationId });
    return response;
  } catch {
    return failure(request, returnTo, correlationId, "exchange_unavailable");
  }
}

function workspaceMatches(configured: string, supplied: string) {
  return configured === "self-service"
    ? /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(supplied)
    : supplied === configured;
}
function failure(
  request: Request,
  returnTo: string,
  correlationId: string,
  reason: string,
) {
  logSecurity({
    event: "handoff_complete",
    outcome: "denied",
    correlationId,
    reason,
  });
  const destination = new URL("/", request.url);
  destination.searchParams.set("access", "unavailable");
  if (returnTo !== "/") destination.searchParams.set("returnTo", returnTo);
  const response = NextResponse.redirect(destination, 303);
  clearHandoffCookies(response, new URL(request.url).protocol === "https:");
  setPrivateHeaders(response, correlationId);
  return response;
}

function clearHandoffCookies(response: NextResponse, secure: boolean) {
  for (const name of Object.values(handoffCookies)) {
    response.cookies.set(name, "", {
      expires: new Date(0),
      httpOnly: true,
      path: "/auth/property-identity",
      sameSite: "lax",
      secure,
    });
  }
}

function setPrivateHeaders(response: NextResponse, correlationId: string) {
  response.headers.set("cache-control", "private, no-store, max-age=0");
  response.headers.set("referrer-policy", "no-referrer");
  response.headers.set("x-correlation-id", correlationId);
  response.headers.set("x-robots-tag", "noindex, nofollow, noarchive, nosnippet");
}
