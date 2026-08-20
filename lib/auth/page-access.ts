import { cookies, headers } from "next/headers";

import {
  OPPORTUNITY_ACCESS_COOKIE,
  type AccessRole,
  specialistRoles,
  verifyOpportunityAccessToken,
} from "./opportunity-access";
import { checkRequestLimit, logSecurity, requestCorrelationId } from "../security/request-guard";

export async function authorizeOpportunityPage(
  allowedRoles: readonly AccessRole[] = specialistRoles,
) {
  const requestHeaders = await headers();
  const correlationId = requestCorrelationId(requestHeaders);
  if (!checkRequestLimit(requestHeaders, "protected-opportunity-page", { limit: 120 })) {
    logSecurity({
      event: "opportunity_page_access",
      outcome: "denied",
      correlationId,
      reason: "rate_limited",
    });
    return { ok: false, status: 429, reason: "rate_limited" } as const;
  }
  const authorization = requestHeaders.get("authorization");
  const bearer = authorization?.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  const cookieStore = await cookies();
  const cookie = cookieStore.get(OPPORTUNITY_ACCESS_COOKIE)?.value ?? "";
  return verifyOpportunityAccessToken(bearer || cookie, allowedRoles);
}
