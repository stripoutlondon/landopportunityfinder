import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { GET as googleSignIn } from "../app/auth/google/route";
import { GET as propertyIdentityCallback } from "../app/auth/property-identity/callback/route";
import { GET as propertyIdentityStart } from "../app/auth/property-identity/start/route";
import {
  AUTHENTICATION_MAINTENANCE,
  AUTHENTICATION_MAINTENANCE_MESSAGE,
} from "../lib/auth/authentication-maintenance";

const root = process.cwd();
const source = (relativePath: string) =>
  fs.readFileSync(path.join(root, relativePath), "utf8");

test("the emergency authentication maintenance gate is explicit", () => {
  assert.equal(AUTHENTICATION_MAINTENANCE, true);
  assert.equal(
    AUTHENTICATION_MAINTENANCE_MESSAGE,
    "Private workspace access is temporarily unavailable while authentication maintenance is completed.",
  );
});

test("authentication entry and callback routes fail closed without external requests", { concurrency: false }, async () => {
  const originalFetch = globalThis.fetch;
  let externalRequests = 0;
  globalThis.fetch = async () => {
    externalRequests += 1;
    throw new Error("external request attempted during authentication maintenance");
  };

  try {
    const requests = [
      googleSignIn(new Request("https://landopportunityfinder.com/auth/google?returnTo=%2Fworkspace")),
      propertyIdentityStart(new Request("https://landopportunityfinder.com/auth/property-identity/start?returnTo=%2Fworkspace")),
      propertyIdentityCallback(new Request("https://landopportunityfinder.com/auth/property-identity/callback?code=guessed&state=guessed")),
    ];
    const responses = await Promise.all(requests);

    for (const response of responses) {
      assert.equal(response.status, 503);
      assert.equal(response.headers.get("location"), null);
      assert.equal(response.headers.get("cache-control"), "private, no-store, max-age=0");
      assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive, nosnippet");
      assert.deepEqual(await response.json(), { error: "Authentication temporarily unavailable" });
    }
    assert.equal(externalRequests, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("public pages expose maintenance wording and no authentication controls", () => {
  const publicSources = [
    "app/page.tsx",
    "app/product/page.tsx",
    "app/how-it-works/page.tsx",
    "components/public-site/AudiencePage.tsx",
    "components/public-site/PublicHeader.tsx",
  ].map(source).join("\n");

  assert.doesNotMatch(publicSources, /\/auth\/google|\/workspace/);
  assert.doesNotMatch(publicSources, /Sign in|Open workspace|Continue with Google/);
  assert.match(publicSources, /AUTHENTICATION_MAINTENANCE_MESSAGE/);

  const workspace = source("app/workspace/page.tsx");
  assert.ok(workspace.indexOf("AUTHENTICATION_MAINTENANCE") < workspace.indexOf("authorizeOpportunityPage()"));
  assert.match(workspace, /reason="maintenance"/);
});

test("the reviewed authentication implementation remains behind the gate", () => {
  const button = source("components/GoogleSignInButton.tsx");
  const callback = source("app/auth/property-identity/callback/route.ts");
  const start = source("app/auth/property-identity/start/route.ts");

  assert.match(button, /\/auth\/google/);
  assert.match(callback, /code_verifier/);
  assert.match(callback, /\/api\/atlas\/opportunities\/token/);
  assert.match(start, /code_challenge_method/);
  assert.ok(callback.indexOf("AUTHENTICATION_MAINTENANCE") < callback.indexOf("fetch("));
});
