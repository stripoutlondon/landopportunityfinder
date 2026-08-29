import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { audiences, useCases } from "../lib/public-site/content";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("all required audiences have distinct routes, images and bounded examples", () => {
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
  assert.match(profile, /Private source evidence, notes, contacts, ownership investigations, scores and tenant identifiers are not part of this projection/);
});

test("machine-readable public discovery excludes protected routes", () => {
  const llms = source("app/llms.txt/route.ts");
  const robots = source("app/robots.ts");
  assert.match(llms, /Anonymous access is limited/);
  assert.doesNotMatch(llms, /ATLAS_OPPORTUNITIES_AUTH|SUPABASE_SERVICE_ROLE|private_notes/);
  for (const path of ["/workspace", "/sources", "/opportunities/", "/verification", "/auth/", "/api/"]) assert.match(robots, new RegExp(path.replaceAll("/", "\\/")));
});
