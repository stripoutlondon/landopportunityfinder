import { assessAcquisitionRoute } from "@/lib/atlas/acquisition-route";
import { deriveOpportunityIntelligence } from "@/lib/atlas/opportunity-intelligence";
import {
  assessOpportunityVerification,
  type VerificationDecision,
} from "@/lib/atlas/verification";
import type { Opportunity } from "@/lib/types";

export type PropertyIdentityOpportunityFilters = {
  query?: string;
  decision?: VerificationDecision | "all";
  planning?: "unpermissioned" | "permissioned" | "other" | "all";
  ownership?: "public" | "private" | "mixed" | "unknown" | "all";
  limit?: number;
};

export type PropertyIdentityOpportunityProjection = {
  opportunityId: string;
  name: string;
  address: string | null;
  locality: string | null;
  postcode: string | null;
  latitude: number | null;
  longitude: number | null;
  areaSqm: number | null;
  sourceType: string;
  status: string;
  opportunityScore: number;
  planningPosition: string;
  planningGroup: "unpermissioned" | "permissioned" | "other";
  ownershipGroup: "public" | "private" | "mixed" | "unknown";
  capacityLabel: string;
  minimumDwellings: number | null;
  maximumDwellings: number | null;
  siteTypes: string[];
  evidenceReadiness: number;
  verificationScore: number;
  decision: VerificationDecision;
  stage: "lead" | "screened" | "candidate";
  constraintStatus: "pending" | "clear" | "flagged";
  acquisitionRoute: string;
  acquisitionStage: "lead" | "investigating" | "verified" | "contact" | "offer";
  acquisitionReadiness: number;
  createdAt: string;
  sourceRevision: string;
  sourceUpdatedAt: string;
};

const excludedStatuses = new Set([
  "acquired",
  "archived",
  "owned",
  "portfolio",
  "rejected",
]);

export function buildPropertyIdentityOpportunityFeed(
  opportunities: Opportunity[],
  filters: PropertyIdentityOpportunityFilters = {},
): PropertyIdentityOpportunityProjection[] {
  const query = filters.query?.trim().toLowerCase() ?? "";
  const limit = Math.max(1, Math.min(filters.limit ?? 60, 100));

  return opportunities
    .filter(
      (opportunity) =>
        !excludedStatuses.has(opportunity.status.trim().toLowerCase()),
    )
    .map(projectOpportunity)
    .filter((opportunity) => {
      const searchable = [
        opportunity.name,
        opportunity.address,
        opportunity.locality,
        opportunity.postcode,
        opportunity.planningPosition,
        ...opportunity.siteTypes,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return (
        (!query || searchable.includes(query)) &&
        (!filters.decision ||
          filters.decision === "all" ||
          opportunity.decision === filters.decision) &&
        (!filters.planning ||
          filters.planning === "all" ||
          opportunity.planningGroup === filters.planning) &&
        (!filters.ownership ||
          filters.ownership === "all" ||
          opportunity.ownershipGroup === filters.ownership)
      );
    })
    .sort(
      (left, right) =>
        right.verificationScore - left.verificationScore ||
        right.opportunityScore - left.opportunityScore,
    )
    .slice(0, limit);
}

function projectOpportunity(
  opportunity: Opportunity,
): PropertyIdentityOpportunityProjection {
  const intelligence = deriveOpportunityIntelligence(opportunity);
  const verification = assessOpportunityVerification(opportunity, intelligence);
  const acquisition = assessAcquisitionRoute(
    opportunity,
    intelligence,
    verification,
  );
  return {
    opportunityId: opportunity.id,
    name: opportunity.name,
    address: opportunity.address,
    locality: opportunity.locality,
    postcode: opportunity.postcode,
    latitude: opportunity.latitude,
    longitude: opportunity.longitude,
    areaSqm: opportunity.area_sqm,
    sourceType: opportunity.source_type,
    status: opportunity.status,
    opportunityScore: opportunity.opportunity_score,
    planningPosition: intelligence.planningPosition,
    planningGroup: intelligence.planningGroup,
    ownershipGroup: intelligence.ownershipGroup,
    capacityLabel: intelligence.capacityLabel,
    minimumDwellings: intelligence.minimumDwellings,
    maximumDwellings: intelligence.maximumDwellings,
    siteTypes: intelligence.siteTypes,
    evidenceReadiness: intelligence.evidenceReadiness,
    verificationScore: verification.verificationScore,
    decision: verification.decision,
    stage: verification.stage,
    constraintStatus: intelligence.constraintStatus,
    acquisitionRoute: acquisition.routeLabel,
    acquisitionStage: acquisition.pipelineStage,
    acquisitionReadiness: acquisition.readiness,
    createdAt: opportunity.created_at,
    sourceRevision: `opportunity:${opportunity.id}:${opportunity.created_at}`,
    sourceUpdatedAt: opportunity.created_at,
  };
}
