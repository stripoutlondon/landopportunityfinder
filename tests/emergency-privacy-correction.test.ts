import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { isSafePublicProfileSlug } from "../lib/self-service/opportunities";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("public-profile identifiers are validated before any storage lookup", () => {
  assert.equal(isSafePublicProfileSlug("ordinary-profile-123"), true);
  for (const slug of [
    "Mixed-Case-Slug",
    "encoded profile",
    "encoded/slash",
    "nested/path",
    "malformed%identifier",
    "x".repeat(81),
  ]) assert.equal(isSafePublicProfileSlug(slug), false);
});

test("unavailable and failed public-profile storage returns not found without exposing classification", () => {
  const repository = source("lib/self-service/opportunities.ts");
  const page = source("app/profiles/[slug]/page.tsx");
  const notFound = source("app/profiles/[slug]/not-found.tsx");
  const proxy = source("proxy.ts");
  assert.match(repository, /if \(!isSafePublicProfileSlug\(slug\)\) return null/);
  assert.match(repository, /if \(!client\) return null/);
  assert.match(repository, /if \(error\) return null/);
  assert.match(repository, /catch \{\s*return null/);
  assert.match(page, /if \(!profile\) notFound\(\)/);
  assert.doesNotMatch(page, /catch\s*\(/);
  assert.match(notFound, /noindex, nofollow, noarchive, nosnippet/);
  assert.doesNotMatch(notFound, /property|opportunity|private|published/i);
  assert.match(proxy, /decodeURIComponent\(pathOnly\)/);
  assert.match(proxy, /status: 400/);
  assert.match(proxy, /unknownProfileWithTrailingSlash/);
  assert.match(proxy, /NextResponse\.redirect\(destination, 308\)/);
});

test("the mobile source table genuinely reflows and is not hidden horizontally", () => {
  const css = source("app/globals.css");
  const mobileRule = css.match(/@media\(max-width:760px\)\{[\s\S]*?\.source-table>div\{[^}]+\}/)?.[0] ?? "";
  assert.match(mobileRule, /min-width:0/);
  assert.match(mobileRule, /grid-template-columns:1fr/);
  assert.doesNotMatch(mobileRule, /overflow-x:hidden/);
  assert.doesNotMatch(mobileRule, /min-width:650px/);
});

test("the permanent browser verifier covers every approved route and required width", () => {
  const verifier = source("scripts/verify-responsive.mjs");
  assert.match(verifier, /320,360,375,390,412,768,1440/);
  assert.match(verifier, /routeCount/);
  assert.match(verifier, /documentScrollWidth/);
  assert.match(verifier, /offscreenControls/);
  assert.match(verifier, /overflowing/);
  assert.match(verifier, /consoleErrors/);
  assert.match(verifier, /externalAuthRequests/);
});
