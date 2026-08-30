import { NextResponse } from "next/server";

import { verifyAtlasRequest } from "@/lib/atlas/atlas-request-verifier";
import {
  buildPropertyIdentityOpportunityFeed,
  type PropertyIdentityOpportunityFilters,
} from "@/lib/atlas/property-identity-opportunities";
import { loadTenantScopedAtlasOpportunities } from "@/lib/atlas/tenant-opportunity-data";

export const dynamic = "force-dynamic";

const decisions = new Set(["all", "investigate", "monitor", "hold"]);
const planningGroups = new Set(["all", "unpermissioned", "permissioned", "other"]);
const ownershipGroups = new Set(["all", "public", "private", "mixed", "unknown"]);

export async function GET(request: Request) {
  const verification = await verifyAtlasRequest(request);
  if (!verification.ok) {
    return NextResponse.json({ error: "Atlas adapter request denied", correlationId: verification.correlationId }, {
      status: verification.status,
      headers: privateHeaders,
    });
  }

  const url = new URL(request.url);
  const filters: PropertyIdentityOpportunityFilters = {
    query: url.searchParams.get("q") ?? undefined,
    decision: enumFilter(url.searchParams.get("decision"), decisions),
    planning: enumFilter(url.searchParams.get("planning"), planningGroups),
    ownership: enumFilter(url.searchParams.get("ownership"), ownershipGroups),
    limit: numberFilter(url.searchParams.get("limit")),
  };
  try {
    const loaded = await loadTenantScopedAtlasOpportunities(verification.scope);
    if (!loaded.configured) throw new Error("not_configured");
    const opportunities = buildPropertyIdentityOpportunityFeed(loaded.opportunities, filters);
    return NextResponse.json({
      schemaVersion: "atlas-opportunity-workspace.v2",
      available: true,
      checkedAt: new Date().toISOString(),
      territory: "Hertsmere",
      disclaimer: "Evidence-led prospects only. Scores do not prove ownership, title, planning, value, viability, compliance or investment suitability.",
      opportunities,
    }, { headers: privateHeaders });
  } catch {
    return NextResponse.json({ error: "LOF opportunity service unavailable", correlationId: verification.correlationId }, {
      status: 503,
      headers: privateHeaders,
    });
  }
}

const privateHeaders = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" };
function enumFilter<T extends string>(value: string | null, allowed: Set<string>): T | undefined {
  return value && allowed.has(value) ? value as T : undefined;
}
function numberFilter(value: string | null) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
