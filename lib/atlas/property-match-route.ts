import { NextResponse } from "next/server";

import { authorizePropertyIdentity } from "@/lib/atlas/property-identity-match";
import { loadEvidenceCounts, loadPropertyMatchCandidates } from "@/lib/atlas/specialist-data";
import { buildPropertyMatchResponse } from "@/lib/contracts/property-match";

export async function handlePropertyMatchRequest(request: Request) {
  const authorization = authorizePropertyIdentity(request);
  if (!authorization.ok) {
    return NextResponse.json({ error: authorization.error }, { status: authorization.status });
  }
  const url = new URL(request.url);
  const address = url.searchParams.get("address")?.trim() ?? "";
  const postcode = url.searchParams.get("postcode")?.trim().toUpperCase() ?? "";
  if (!address) {
    return NextResponse.json({ error: "address is required" }, { status: 400 });
  }
  try {
    const candidates = await loadPropertyMatchCandidates(address, postcode);
    if (!candidates) {
      return NextResponse.json({ error: "LOF data is not configured" }, { status: 503 });
    }
    const evidenceCounts = await loadEvidenceCounts(candidates.map((candidate) => candidate.id));
    return NextResponse.json(
      buildPropertyMatchResponse({
        requestedAddress: address,
        requestedPostcode: postcode,
        candidates,
        evidenceCounts,
      }),
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "LOF match query failed" }, { status: 503 });
  }
}
