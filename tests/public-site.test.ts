import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { audiences, useCases } from "../lib/public-site/content";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("all required audiences have distinct routes, images and useful synthetic examples", () => {
  assert.equal(audiences.length, 9);
  assert.equal(new Set(audiences.map(({ slug }) => slug)).size, audiences.length);
  assert.equal(new Set(audiences.map(({ image }) => image)).size, audiences.length);
  for (const audience of audiences) {
    assert.ok(audience.example.signals.length >= 3);
    assert.ok(audience.example.evidenceGaps.length >= 3);
    assert.ok(existsSync(new URL(`public${audience.image}`, root)));
  }
});

test("all required use cases are routable and state decision boundaries", () => {
  assert.equal(useCases.length, 6);
  assert.equal(new Set(useCases.map(({ slug }) => slug)).size, useCases.length);
  for (const useCase of useCases) {
    assert.ok(useCase.steps.length >= 4);
    assert.ok(useCase.boundaries.length >= 3);
    assert.ok(useCase.audienceSlugs.every((slug) => audiences.some((audience) => audience.slug === slug)));
  }
});

test("the synthetic public profile bypasses private storage and remains clearly labelled", () => {
  const profile = source("app/profiles/[slug]/page.tsx");
  assert.match(profile, /riverside-works-demonstration/);
  assert.match(profile, /This entire record is synthetic/);
  assert.match(profile, /slug === DEMONSTRATION_SLUG \? demonstration : await getPublishedSelfServiceProfile/);
  assert.match(profile, /Private source evidence, notes, contacts, ownership investigations, scores and tenant identifiers are not included in a shared profile/);
});

test("machine-readable public discovery excludes protected routes", () => {
  const llms = source("app/llms.txt/route.ts");
  const robots = source("app/robots.ts");
  assert.match(llms, /Anonymous visitors can use the public website/);
  assert.doesNotMatch(llms, /ATLAS_OPPORTUNITIES_AUTH|SUPABASE_SERVICE_ROLE|private_notes/);
  for (const path of ["/workspace", "/sources", "/opportunities", "/verification", "/onboarding", "/auth", "/api"]) assert.match(robots, new RegExp(path.replaceAll("/", "\\/")));
});

test("public positioning is LOF-centric and uses the owner-approved category", () => {
  const homepage = source("app/page.tsx");
  const content = source("lib/public-site/content.ts");
  const header = source("components/public-site/PublicHeader.tsx");
  const footer = source("components/public-site/PublicFooter.tsx");
  const llms = source("app/llms.txt/route.ts");
  const publicCopy = `${homepage}\n${header}\n${footer}`;
  assert.match(content, /Land Opportunity Finder is a property and land opportunity research platform that helps authorised users organise possible opportunities, review their sources, compare records and identify the next investigation required/);
  assert.doesNotMatch(publicCopy, /Atlas|Property Identity|public projection|evidence discipline|permitted portfolio|capture a candidate/i);
  assert.match(llms, /Atlas is a separate restricted product/);
  assert.match(header, /Who it&apos;s for/);
  assert.match(header, /href="\/product"/);
  assert.match(footer, /FAQ/);
});

test("the approved audience taxonomy and lead use cases are present", () => {
  const requiredAudiences = ["property-developers", "property-investors-acquisition-teams", "land-development-agents", "commercial-property-advisers", "planning-consultants", "asset-managers-portfolio-owners", "landowners-underused-property", "local-authorities-regeneration", "multi-site-occupiers"];
  for (const slug of requiredAudiences) assert.ok(audiences.some((audience) => audience.slug === slug));
  for (const slug of ["find-underused-commercial-property", "review-opportunity-evidence", "compare-shortlist-possible-sites", "prepare-specialist-handover", "share-limited-opportunity-profile"]) assert.ok(useCases.some((useCase) => useCase.slug === slug));
});
