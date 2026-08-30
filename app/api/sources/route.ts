import { NextResponse } from "next/server";
import { hertsmereSources } from "@/lib/atlas/sources";
import { authorizeOpportunityRequest } from "@/lib/auth/opportunity-access";

export async function GET(request: Request) {
  const access = authorizeOpportunityRequest(request);
  if (!access.ok || access.principal.accessClass === "lof_self_service") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ territory: "Hertsmere", sources: hertsmereSources }, { headers: { "Cache-Control": "private, no-store" } });
}
