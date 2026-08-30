import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { GET as llmsResponse } from "../app/llms.txt/route";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { SITE_URL } from "../lib/public-site/content";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the apex domain is canonical and www permanently redirects to it", () => {
  assert.equal(SITE_URL, "https://landopportunityfinder.com");
  const config = source("next.config.ts");
  assert.match(config, /value: "www\.landopportunityfinder\.com"/);
  assert.match(config, /destination: "https:\/\/landopportunityfinder\.com\/:path\*"/);
  assert.match(config, /permanent: true/);
});

test("the sitemap contains only approved public marketing and synthetic routes", () => {
  const urls = sitemap().map(({ url }) => url);
  assert.equal(urls.length, 30);
  assert.ok(urls.every((url) => url.startsWith(`${SITE_URL}/`) || url === SITE_URL));
  assert.ok(urls.includes(`${SITE_URL}/profiles/riverside-works-demonstration`));
  assert.ok(urls.includes(`${SITE_URL}/research-sources`));
  assert.ok(urls.every((url) => !/\/(?:workspace|sources|opportunities|verification|onboarding|auth|api)(?:\/|$)/.test(url)));
  assert.equal(urls.filter((url) => url.includes("/profiles/")).length, 1);
});

test("robots excludes every private boundary and points to the apex sitemap", () => {
  const policy = robots();
  assert.equal(policy.sitemap, `${SITE_URL}/sitemap.xml`);
  assert.equal(policy.host, SITE_URL);
  const disallow = Array.isArray(policy.rules) ? policy.rules.flatMap((rule) => rule.disallow ?? []) : policy.rules.disallow ?? [];
  for (const path of ["/workspace", "/sources", "/opportunities", "/verification", "/onboarding", "/auth", "/api", "/_next/data"]) assert.ok(disallow.includes(path));
});

test("structured discovery explains limits without exposing operational records", async () => {
  const homepage = source("app/page.tsx");
  const profile = source("app/profiles/[slug]/page.tsx");
  const llms = await (await llmsResponse()).text();
  assert.match(homepage, /"@type": "WebSite"/);
  assert.match(homepage, /"@type": "SoftwareApplication"/);
  assert.match(homepage, /"@type": "Organization"/);
  assert.match(profile, /"@type": "WebPage"/);
  assert.match(profile, /slug !== DEMONSTRATION_SLUG/);
  assert.match(profile, /isDemonstration \? <script type="application\/ld\+json"/);
  assert.doesNotMatch(profile, /PUBLIC_PROFILE_INDEXING_ENABLED/);
  assert.match(llms, /does not certify or guarantee availability, ownership, title, planning outcome, viability, value, investment suitability or returns/);
  assert.match(llms, /Atlas is a separate restricted product/);
  assert.doesNotMatch(`${homepage}\n${profile}\n${llms}`, /proprietor_name|title_number|company_number|private_notes|raw_evidence|tenant_id/);
});

test("Preview and operational routes receive noindex response headers", () => {
  const config = source("next.config.ts");
  assert.match(config, /process\.env\.VERCEL_ENV !== "production"/);
  assert.match(config, /X-Robots-Tag/);
  for (const path of ["workspace", "sources", "opportunities", "onboarding", "verification", "auth", "api"]) assert.match(config, new RegExp(`/${path}`));
});
