import { cookies, headers } from "next/headers";

import {
  OPPORTUNITY_ACCESS_COOKIE,
  type AccessRole,
  specialistRoles,
  verifyOpportunityAccessToken,
} from "./opportunity-access";

export async function authorizeOpportunityPage(
  allowedRoles: readonly AccessRole[] = specialistRoles,
) {
  const requestHeaders = await headers();
  const authorization = requestHeaders.get("authorization");
  const bearer = authorization?.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  const cookieStore = await cookies();
  const cookie = cookieStore.get(OPPORTUNITY_ACCESS_COOKIE)?.value ?? "";
  return verifyOpportunityAccessToken(bearer || cookie, allowedRoles);
}
