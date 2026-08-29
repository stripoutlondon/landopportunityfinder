import { audiences, SITE_URL, useCases } from "@/lib/public-site/content";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Land Opportunity Finder",
    "",
    "> Evidence-led property and land opportunity research for authorised professionals.",
    "",
    "Land Opportunity Finder helps users structure early property signals, source references, uncertainty and evidence gaps before further professional investigation.",
    "It does not certify ownership, title, planning, availability, viability, value, insurability, lending suitability or investment returns.",
    "Public profiles are deliberately limited projections. Private evidence, notes, contacts, ownership investigations, scores and tenant identifiers are excluded.",
    "",
    "## Core pages",
    `- [What is Land Opportunity Finder?](${SITE_URL}/what-is-land-opportunity-finder)`,
    `- [How it works](${SITE_URL}/how-it-works)`,
    `- [Methodology](${SITE_URL}/methodology)`,
    `- [Audiences](${SITE_URL}/audiences)`,
    `- [Use cases](${SITE_URL}/use-cases)`,
    `- [LOF and Atlas](${SITE_URL}/relationship-with-atlas)`,
    `- [Crawler policy](${SITE_URL}/crawler-policy)`,
    "",
    "## Audience pages",
    ...audiences.map((audience) => `- [${audience.name}](${SITE_URL}/audiences/${audience.slug})`),
    "",
    "## Use-case pages",
    ...useCases.map((useCase) => `- [${useCase.title}](${SITE_URL}/use-cases/${useCase.slug})`),
    "",
    "## Access boundary",
    "Anonymous access is limited to public pages and deliberately published public projections. Workspace and API routes require authorisation and are excluded from crawling.",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
