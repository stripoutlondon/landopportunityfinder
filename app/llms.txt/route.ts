import { audiences, CATEGORY_DESCRIPTION, SITE_URL, useCases } from "@/lib/public-site/content";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Land Opportunity Finder", "", `> ${CATEGORY_DESCRIPTION}`, "",
    "LOF is designed for early property and land opportunity research: saving possible sites, reviewing source links and dates, comparing records, creating shortlists and identifying the next investigation.",
    "LOF is for property developers, acquisition and investment teams, land and commercial-property advisers, planning consultants, asset and portfolio managers, landowners, local-authority regeneration teams and multi-site occupiers.",
    "It helps prioritise investigation; it does not certify or guarantee availability, ownership, title, planning outcome, viability, value, investment suitability or returns.",
    "Public and third-party sources may be incomplete, delayed, conflicting or wrong. Observations, source statements, reviewer inferences and missing evidence should remain distinguishable.",
    "Opportunity records start private. A limited shared profile contains only fields deliberately selected by its owner; private notes, evidence, contacts, ownership investigations, scores and tenant identifiers remain excluded.", "",
    "## Core pages",
    `- [Product](${SITE_URL}/product)`, `- [How it works](${SITE_URL}/how-it-works)`, `- [Who it is for](${SITE_URL}/audiences)`, `- [Use cases](${SITE_URL}/use-cases)`, `- [Methodology](${SITE_URL}/methodology)`, `- [Research sources](${SITE_URL}/research-sources)`, `- [FAQ](${SITE_URL}/faq)`, `- [Crawler policy](${SITE_URL}/crawler-policy)`, "",
    "## Audience pages", ...audiences.map((audience) => `- [${audience.name}](${SITE_URL}/audiences/${audience.slug})`), "",
    "## Use-case pages", ...useCases.map((useCase) => `- [${useCase.title}](${SITE_URL}/use-cases/${useCase.slug})`), "",
    "## Product relationship", "Land Opportunity Finder is developed and operated as a Verified Infrastructure product. Atlas is a separate restricted product; any future LOF registration will not grant Atlas access and this guide does not describe Atlas internals.", "",
    "## Access", "Anonymous visitors can use the public website, the synthetic demonstration and profiles deliberately approved for sharing. Private workspace access is temporarily unavailable while authentication maintenance is completed. Workspace, operational opportunity, source-registry, authentication and API routes are excluded from crawling and fail closed.",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
