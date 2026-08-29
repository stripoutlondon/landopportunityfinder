import { NextResponse } from "next/server";

import { safeReturnTo } from "@/lib/auth/property-identity-handoff";

export function GET(request: Request) {
  const incoming = new URL(request.url);
  const destination = new URL("/auth/property-identity/start", incoming.origin);
  destination.searchParams.set("returnTo", safeReturnTo(incoming.searchParams.get("returnTo")));
  return NextResponse.redirect(destination, 307);
}
