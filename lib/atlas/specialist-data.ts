import { getSupabaseAdmin } from "@/lib/supabase";
import type { Opportunity } from "@/lib/types";
import type { PropertyMatchCandidate } from "@/lib/contracts/property-match";

export type EvidenceRecord = {
  id: string;
  title: string;
  summary: string | null;
  evidence_type: string;
  confidence: number;
  source_url: string | null;
  observed_at: string | null;
  created_at: string;
};

export type VerificationTaskRecord = {
  id: string;
  opportunity_id?: string;
  title: string;
  instructions: string | null;
  status: string;
  priority: string;
};

const syntheticOpportunity: Opportunity = {
  id: "synthetic-security-case-001",
  name: "Synthetic workspace-only yard",
  address: "1 Synthetic Test Yard",
  locality: "Borehamwood",
  postcode: "WD6 0ZZ",
  latitude: 51.66,
  longitude: -0.27,
  area_sqm: 900,
  source_type: "synthetic_preview",
  source_reference: "SYNTHETIC-ONLY-001",
  ownership_status: "registered corporate",
  proprietor_name: "Synthetic Example Holdings Ltd",
  company_number: "00000000",
  company_status: "active",
  title_number: "SYNTHETIC-TITLE-001",
  vacancy_signal: 70,
  planning_signal: 62,
  access_signal: 74,
  assembly_signal: 55,
  constraint_penalty: 20,
  evidence_confidence: 65,
  opportunity_score: 71,
  acquisition_route: "Synthetic route for isolated acceptance only",
  rationale: "Synthetic specialist rationale for authorization testing only.",
  status: "new",
  raw_evidence: { synthetic: true },
  created_at: "2026-08-20T12:00:00.000Z",
};

const syntheticEvidence: EvidenceRecord[] = [
  {
    id: "synthetic-evidence-001",
    title: "Synthetic title check",
    summary: "Synthetic evidence visible only to an authorised workspace.",
    evidence_type: "title_verification",
    confidence: 80,
    source_url: "https://example.invalid/synthetic-evidence",
    observed_at: "2026-08-20T12:00:00.000Z",
    created_at: "2026-08-20T12:00:00.000Z",
  },
];

const syntheticTasks: VerificationTaskRecord[] = [
  {
    id: "synthetic-task-001",
    opportunity_id: syntheticOpportunity.id,
    title: "Confirm synthetic authority",
    instructions: "Synthetic operator task for isolated acceptance only.",
    status: "open",
    priority: "high",
  },
];

export async function loadAllOpportunities() {
  if (syntheticPreviewEnabled()) {
    return { opportunities: [syntheticOpportunity], configured: true, synthetic: true };
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { opportunities: [] as Opportunity[], configured: false, synthetic: false };
  }
  const { data, error } = await supabase
    .from("opportunities")
    .select("*")
    .order("opportunity_score", { ascending: false })
    .limit(500);
  if (error) throw new Error("Opportunity query failed");
  return {
    opportunities: (data as Opportunity[] | null) ?? [],
    configured: true,
    synthetic: false,
  };
}

export async function loadSpecialistCase(id: string) {
  if (syntheticPreviewEnabled()) {
    return id === syntheticOpportunity.id
      ? {
          opportunity: syntheticOpportunity,
          evidence: syntheticEvidence,
          tasks: syntheticTasks,
          synthetic: true,
        }
      : null;
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  const [opportunityResult, evidenceResult, taskResult] = await Promise.all([
    supabase.from("opportunities").select("*").eq("id", id).single(),
    supabase
      .from("evidence_items")
      .select("id,title,summary,evidence_type,confidence,source_url,observed_at,created_at")
      .eq("opportunity_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("verification_tasks")
      .select("id,title,instructions,status,priority")
      .eq("opportunity_id", id)
      .order("created_at", { ascending: true }),
  ]);
  const opportunity = opportunityResult.data as Opportunity | null;
  if (!opportunity) return null;
  return {
    opportunity,
    evidence: (evidenceResult.data as EvidenceRecord[] | null) ?? [],
    tasks: (taskResult.data as VerificationTaskRecord[] | null) ?? [],
    synthetic: false,
  };
}

export async function loadVerificationQueueData() {
  if (syntheticPreviewEnabled()) {
    return { opportunities: [syntheticOpportunity], tasks: syntheticTasks };
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) return { opportunities: [] as Opportunity[], tasks: [] as VerificationTaskRecord[] };
  const [opportunityResult, taskResult] = await Promise.all([
    supabase.from("opportunities").select("*").order("opportunity_score", { ascending: false }).limit(500),
    supabase.from("verification_tasks").select("id,opportunity_id,title,status,priority").neq("status", "completed"),
  ]);
  return {
    opportunities: (opportunityResult.data as Opportunity[] | null) ?? [],
    tasks: (taskResult.data as VerificationTaskRecord[] | null) ?? [],
  };
}

export async function loadEvidenceCounts(opportunityIds: string[]) {
  if (syntheticPreviewEnabled()) {
    return new Map([[syntheticOpportunity.id, syntheticEvidence.length]]);
  }
  const counts = new Map<string, number>();
  if (!opportunityIds.length) return counts;
  const supabase = getSupabaseAdmin();
  if (!supabase) return counts;
  const { data } = await supabase
    .from("evidence_items")
    .select("opportunity_id")
    .in("opportunity_id", opportunityIds);
  for (const item of data ?? []) {
    counts.set(item.opportunity_id, (counts.get(item.opportunity_id) ?? 0) + 1);
  }
  return counts;
}

export async function loadPropertyMatchCandidates(address: string, postcode: string) {
  if (syntheticPreviewEnabled()) return [syntheticOpportunity];
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  let query = supabase
    .from("opportunities")
    .select("id,name,address,locality,postcode,evidence_confidence,title_number,company_number,created_at")
    .limit(20);
  if (postcode) {
    query = query.eq("postcode", postcode);
  } else {
    const firstToken = address.split(/\s+/).find((token) => token.length > 2);
    query = query.ilike("address", `%${firstToken ?? address.slice(0, 20)}%`);
  }
  const { data, error } = await query;
  if (error) throw new Error("Opportunity match query failed");
  return (data as PropertyMatchCandidate[] | null) ?? [];
}

export function syntheticPreviewEnabled() {
  const previewRuntime =
    process.env.VERCEL_ENV === "preview" ||
    process.env.ATLAS_OPPORTUNITIES_RUNTIME_ENV === "local-preview";
  return (
    process.env.ATLAS_OPPORTUNITIES_SYNTHETIC_PREVIEW === "synthetic-security-v1" &&
    previewRuntime
  );
}
