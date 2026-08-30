import { NextResponse } from "next/server";

import {
  AUTHENTICATION_MAINTENANCE,
  authenticationMaintenanceResponse,
} from "@/lib/auth/authentication-maintenance";
import { safeReturnTo } from "@/lib/auth/property-identity-handoff";

export function GET(request: Request) {
  if (AUTHENTICATION_MAINTENANCE) return authenticationMaintenanceResponse();

  const incoming = new URL(request.url);
  const destination = new URL("/auth/property-identity/start", incoming.origin);
  destination.searchParams.set("returnTo", safeReturnTo(incoming.searchParams.get("returnTo")));
  return NextResponse.redirect(destination, 307);
}
