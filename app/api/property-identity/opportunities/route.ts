import { NextResponse } from "next/server";

import {
  buildPropertyIdentityOpportunityFeed,
  type PropertyIdentityOpportunityFilters,
} from "@/lib/atlas/property-identity-opportunities";
import { authorizePropertyIdentity } from "@/lib/atlas/property-identity-match";
import { loadAllOpportunities } from "@/lib/atlas/specialist-data";

export const dynamic = "force-dynamic";

const decisions = new Set(["all", "investigate", "monitor", "hold"]);
const planningGroups = new Set([
  "all",
  "unpermissioned",
  "permissioned",
  "other",
]);
const ownershipGroups = new Set([
  "all",
  "public",
  "private",
  "mixed",
  "unknown",
]);

export async function GET(request: Request) {
  const authorization = authorizePropertyIdentity(request);
  if (!authorization.ok) {
    return NextResponse.json(
      { error: authorization.error },
      { status: authorization.status },
    );
  }

  let loaded: Awaited<ReturnType<typeof loadAllOpportunities>>;
  try {
    loaded = await loadAllOpportunities();
  } catch {
    return NextResponse.json(
      { error: "LOF opportunity query failed" },
      { status: 503 },
    );
  }
  if (!loaded.configured) {
    return NextResponse.json(
      { error: "LOF opportunity data is not configured" },
      { status: 503 },
    );
  }

  const url = new URL(request.url);
  const filters: PropertyIdentityOpportunityFilters = {
    query: url.searchParams.get("q") ?? undefined,
    decision: enumFilter(url.searchParams.get("decision"), decisions),
    planning: enumFilter(url.searchParams.get("planning"), planningGroups),
    ownership: enumFilter(url.searchParams.get("ownership"), ownershipGroups),
    limit: numberFilter(url.searchParams.get("limit")),
  };

  const opportunities = buildPropertyIdentityOpportunityFeed(
    loaded.opportunities,
    filters,
  );
  return NextResponse.json({
    schemaVersion: "atlas-opportunity-summary.v1",
    available: true,
    checkedAt: new Date().toISOString(),
    territory: "Hertsmere",
    disclaimer:
      "Evidence-led acquisition prospects only. Every title, planning, access and constraint position requires human verification before contact or reliance.",
    summary: {
      total: opportunities.length,
      investigate: opportunities.filter(
        (opportunity) => opportunity.decision === "investigate",
      ).length,
      monitor: opportunities.filter(
        (opportunity) => opportunity.decision === "monitor",
      ).length,
      hold: opportunities.filter(
        (opportunity) => opportunity.decision === "hold",
      ).length,
    },
    opportunities,
  }, { headers: { "Cache-Control": "private, no-store" } });
}

function enumFilter<T extends string>(
  value: string | null,
  allowed: Set<string>,
): T | undefined {
  return value && allowed.has(value) ? (value as T) : undefined;
}

function numberFilter(value: string | null) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
