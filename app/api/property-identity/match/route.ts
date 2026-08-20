import { handlePropertyMatchRequest } from "@/lib/atlas/property-match-route";

export const dynamic = "force-dynamic";

// Temporary compatibility path. Remove after every Property Identity environment
// has accepted property-match.v1 on /api/v1/property-matches.
export const GET = handlePropertyMatchRequest;
