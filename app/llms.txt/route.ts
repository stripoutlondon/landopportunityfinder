import { audiences, CATEGORY_DESCRIPTION, SITE_URL, useCases } from "@/lib/public-site/content";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Land Opportunity Finder", "", `> ${CATEGORY_DESCRIPTION}`, "",
    "LOF is designed for early property and land opportunity research: saving possible sites, reviewing source links and dates, comparing records, creating shortlists and identifying the next investigation.",
    "It does not certify ownership, title, planning, availability, viability, value or investment returns.",
    "Opportunity records start private. A limited shared profile contains only fields deliberately selected by its owner; private notes, evidence, contacts, ownership investigations, scores and tenant identifiers remain excluded.", "",
    "## Core pages",
    `- [Product](${SITE_URL}/product)`, `- [How it works](${SITE_URL}/how-it-works)`, `- [Who it is for](${SITE_URL}/audiences)`, `- [Use cases](${SITE_URL}/use-cases)`, `- [Methodology](${SITE_URL}/methodology)`, `- [FAQ](${SITE_URL}/faq)`, `- [Crawler policy](${SITE_URL}/crawler-policy)`, "",
    "## Audience pages", ...audiences.map((audience) => `- [${audience.name}](${SITE_URL}/audiences/${audience.slug})`), "",
    "## Use-case pages", ...useCases.map((useCase) => `- [${useCase.title}](${SITE_URL}/use-cases/${useCase.slug})`), "",
    "## Access", "Anonymous visitors can use the public website and profiles deliberately approved for sharing. Workspace and API routes require authorisation and are excluded from crawling.",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
