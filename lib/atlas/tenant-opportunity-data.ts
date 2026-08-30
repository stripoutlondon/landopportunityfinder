import type { SupabaseClient } from "@supabase/supabase-js";

import type { AtlasAdapterScope } from "@/lib/atlas/atlas-request-verifier";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { Opportunity } from "@/lib/types";

type TenantOpportunityRow = Opportunity & {
  organisation_id: string;
  workspace_id: string;
};

const opportunityColumns = [
  "id",
  "organisation_id",
  "workspace_id",
  "name",
  "address",
  "locality",
  "postcode",
  "latitude",
  "longitude",
  "area_sqm",
  "source_type",
  "source_reference",
  "ownership_status",
  "proprietor_name",
  "company_number",
  "company_status",
  "title_number",
  "vacancy_signal",
  "planning_signal",
  "access_signal",
  "assembly_signal",
  "constraint_penalty",
  "evidence_confidence",
  "opportunity_score",
  "acquisition_route",
  "rationale",
  "status",
  "raw_evidence",
  "created_at",
].join(",");

export async function loadTenantScopedAtlasOpportunities(
  scope: AtlasAdapterScope,
  client: SupabaseClient | null = getSupabaseAdmin(),
) {
  if (!client) {
    return { opportunities: [] as Opportunity[], configured: false };
  }

  const { data, error } = await client
    .from("atlas_adapter_opportunities")
    .select(opportunityColumns)
    .eq("organisation_id", scope.organisationId)
    .eq("workspace_id", scope.workspaceId)
    .order("opportunity_score", { ascending: false })
    .limit(500);
  if (error) throw new Error("Tenant-scoped opportunity query failed");

  return {
    opportunities: filterTenantOpportunities(
      (data as unknown as TenantOpportunityRow[] | null) ?? [],
      scope,
    ),
    configured: true,
  };
}

export function filterTenantOpportunities(
  rows: TenantOpportunityRow[],
  scope: Pick<AtlasAdapterScope, "organisationId" | "workspaceId">,
): Opportunity[] {
  return rows
    .filter(
      (row) =>
        row.organisation_id === scope.organisationId &&
        row.workspace_id === scope.workspaceId,
    )
    .map(
      ({ organisation_id: _organisationId, workspace_id: _workspaceId, ...opportunity }) =>
        opportunity,
    );
}
