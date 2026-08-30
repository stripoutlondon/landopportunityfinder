import { randomUUID } from "node:crypto";
import { cache } from "react";

import { getSupabaseAdmin } from "@/lib/supabase";

export type SelfServiceOpportunity = {
  id: string;
  publicId: string;
  publicSlug: string;
  workspaceId: string;
  subjectId: string;
  name: string;
  address: string;
  locality: string | null;
  postcode: string | null;
  propertyType: string;
  privateNotes: string | null;
  publicationStatus: "private" | "published" | "withdrawn";
  publicHeadline: string | null;
  publicSummary: string | null;
  publicLocality: string | null;
  publicPropertyType: string | null;
  updatedAt: string;
};

export async function getSelfServiceOpportunity(workspaceId: string, subjectId: string) {
  const client = requiredClient();
  const { data, error } = await client
    .from("self_service_opportunities")
    .select("*")
    .eq("workspace_id", workspaceId)
    .eq("created_by_subject_id", subjectId)
    .maybeSingle();
  if (error) throw new Error("Personal portfolio query failed");
  return data ? map(data) : null;
}

export async function createSelfServiceOpportunity(input: {
  workspaceId: string;
  subjectId: string;
  name: string;
  address: string;
  locality?: string;
  postcode?: string;
  propertyType: string;
  privateNotes?: string;
}) {
  const client = requiredClient();
  const id = randomUUID();
  const { data, error } = await client.rpc("create_self_service_opportunity", {
    p_workspace_id: input.workspaceId,
    p_subject_id: input.subjectId,
    p_public_id: `lof_${id}`,
    p_public_slug: `${slugify(input.name)}-${id.replaceAll("-", "").slice(0, 8)}`,
    p_name: input.name,
    p_address: input.address,
    p_locality: input.locality ?? "",
    p_postcode: input.postcode ?? "",
    p_property_type: input.propertyType,
    p_private_notes: input.privateNotes ?? "",
  });
  if (error) {
    if (error.code === "23505") throw new Error("record_limit_reached");
    throw new Error("Personal opportunity creation failed");
  }
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new Error("Personal opportunity creation returned no record");
  return map(row);
}

export async function publishSelfServiceOpportunity(input: {
  workspaceId: string;
  subjectId: string;
  opportunityId: string;
  includeSummary: boolean;
  includeLocality: boolean;
  includePropertyType: boolean;
}) {
  const client = requiredClient();
  const { error } = await client.rpc("publish_self_service_opportunity", {
    p_workspace_id: input.workspaceId,
    p_subject_id: input.subjectId,
    p_opportunity_id: input.opportunityId,
    p_include_summary: input.includeSummary,
    p_include_locality: input.includeLocality,
    p_include_property_type: input.includePropertyType,
    p_published_at: new Date().toISOString(),
  });
  if (error) throw new Error("Public profile update failed");
}

export async function withdrawSelfServiceOpportunity(input: {
  workspaceId: string;
  subjectId: string;
  opportunityId: string;
}) {
  const client = requiredClient();
  const { error } = await client.rpc("withdraw_self_service_opportunity", {
    p_workspace_id: input.workspaceId,
    p_subject_id: input.subjectId,
    p_opportunity_id: input.opportunityId,
    p_withdrawn_at: new Date().toISOString(),
  });
  if (error) throw new Error("Public profile withdrawal failed");
}

const PUBLIC_PROFILE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isSafePublicProfileSlug(slug: string) {
  return slug.length <= 80 && PUBLIC_PROFILE_SLUG.test(slug);
}

export const getPublishedSelfServiceProfile = cache(async (slug: string) => {
  if (!isSafePublicProfileSlug(slug)) return null;
  const client = getSupabaseAdmin();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from("self_service_opportunities")
      .select("public_id,public_slug,public_headline,public_summary,public_locality,public_property_type,published_at,updated_at")
      .eq("public_slug", slug)
      .eq("publication_status", "published")
      .maybeSingle();
    if (error) return null;
    return data;
  } catch {
    return null;
  }
});

function requiredClient() {
  const client = getSupabaseAdmin();
  if (!client) throw new Error("Personal portfolio storage is not configured");
  return client;
}

function slugify(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "opportunity";
}

function map(row: Record<string, unknown>): SelfServiceOpportunity {
  return {
    id: String(row.id), publicId: String(row.public_id), publicSlug: String(row.public_slug),
    workspaceId: String(row.workspace_id), subjectId: String(row.created_by_subject_id),
    name: String(row.name), address: String(row.address),
    locality: row.locality ? String(row.locality) : null,
    postcode: row.postcode ? String(row.postcode) : null,
    propertyType: String(row.property_type),
    privateNotes: row.private_notes ? String(row.private_notes) : null,
    publicationStatus: String(row.publication_status) as SelfServiceOpportunity["publicationStatus"],
    publicHeadline: row.public_headline ? String(row.public_headline) : null,
    publicSummary: row.public_summary ? String(row.public_summary) : null,
    publicLocality: row.public_locality ? String(row.public_locality) : null,
    publicPropertyType: row.public_property_type ? String(row.public_property_type) : null,
    updatedAt: String(row.updated_at),
  };
}
