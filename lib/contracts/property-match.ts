import type { Opportunity } from "@/lib/types";

import { scorePropertyIdentityMatch } from "@/lib/atlas/property-identity-match";

export const PROPERTY_MATCH_SCHEMA_VERSION = "property-match.v1" as const;

export type PropertyMatchProjectionV1 = {
  opportunityId: string;
  displayAddress: string;
  confidence: number;
  safeSignalCodes: string[];
  evidenceGapCodes: string[];
  sourceRevision: string;
  sourceUpdatedAt: string;
};

export type PropertyMatchResponseV1 = {
  schemaVersion: typeof PROPERTY_MATCH_SCHEMA_VERSION;
  available: true;
  checkedAt: string;
  matches: PropertyMatchProjectionV1[];
  coverage: {
    identity: "available";
    ownership: "partial";
    planning: "partial";
  };
};

export type PropertyMatchCandidate = Pick<
  Opportunity,
  | "id"
  | "name"
  | "address"
  | "locality"
  | "postcode"
  | "evidence_confidence"
  | "title_number"
  | "company_number"
  | "created_at"
>;

export function buildPropertyMatchResponse(input: {
  requestedAddress: string;
  requestedPostcode: string;
  candidates: PropertyMatchCandidate[];
  evidenceCounts: Map<string, number>;
  checkedAt?: string;
}): PropertyMatchResponseV1 {
  const matches = input.candidates
    .map((candidate) => {
      const evidenceCount = input.evidenceCounts.get(candidate.id) ?? 0;
      const exactPostcode =
        normalizePostcode(input.requestedPostcode) === normalizePostcode(candidate.postcode);
      return {
        opportunityId: candidate.id,
        displayAddress: [candidate.address ?? candidate.name, candidate.locality, candidate.postcode]
          .filter(Boolean)
          .join(", "),
        confidence: scorePropertyIdentityMatch({
          requestedAddress: input.requestedAddress,
          requestedPostcode: input.requestedPostcode,
          candidateAddress: candidate.address,
          candidatePostcode: candidate.postcode,
          evidenceConfidence: candidate.evidence_confidence,
          titleNumber: candidate.title_number,
          companyNumber: candidate.company_number,
        }),
        safeSignalCodes: [
          "address_similarity",
          ...(exactPostcode ? ["postcode_exact"] : []),
          ...(evidenceCount > 0 ? ["supporting_evidence_present"] : []),
        ],
        evidenceGapCodes: evidenceCount > 0 ? [] : ["supporting_evidence_not_available"],
        sourceRevision: `opportunity:${candidate.id}:${candidate.created_at}`,
        sourceUpdatedAt: candidate.created_at,
      } satisfies PropertyMatchProjectionV1;
    })
    .filter((match) => match.confidence >= 25)
    .sort((left, right) => right.confidence - left.confidence)
    .slice(0, 5);

  return {
    schemaVersion: PROPERTY_MATCH_SCHEMA_VERSION,
    available: true,
    checkedAt: input.checkedAt ?? new Date().toISOString(),
    matches,
    coverage: { identity: "available", ownership: "partial", planning: "partial" },
  };
}

function normalizePostcode(value?: string | null) {
  return value?.toUpperCase().replace(/\s+/g, "") ?? "";
}
