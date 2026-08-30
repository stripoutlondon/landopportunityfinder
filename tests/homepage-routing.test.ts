import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the public homepage is marketing-only and exposes no authentication control during maintenance", () => {
  const page = source("app/page.tsx");
  const button = source("components/GoogleSignInButton.tsx");
  assert.match(page, /Find and review property opportunities with better evidence/);
  assert.match(page, /AUTHENTICATION_MAINTENANCE_MESSAGE/);
  assert.doesNotMatch(page, /GoogleSignInButton|Open workspace|\/auth\/google/);
  // The reviewed control remains available behind the explicit maintenance gate.
  assert.match(button, /Sign in with Google/);
  assert.match(button, /\/auth\/google/);
  assert.doesNotMatch(button, /\/auth\/property-identity\/start/);
  assert.doesNotMatch(page, /OpportunityExplorer|getSupabaseAdmin|loadAllOpportunities/);
  assert.doesNotMatch(page, /proprietor_name|title_number|company_number|raw_evidence/);
});

test("the LOF Google facade fails closed before its retained hardened handoff", () => {
  const facade = source("app/auth/google/route.ts");
  assert.ok(facade.indexOf("AUTHENTICATION_MAINTENANCE") < facade.indexOf("safeReturnTo(incoming"));
  assert.match(facade, /authenticationMaintenanceResponse/);
  assert.match(facade, /safeReturnTo/);
  assert.match(facade, /\/auth\/property-identity\/start/);
  assert.match(facade, /NextResponse\.redirect\(destination, 307\)/);
});

test("the workspace authorizes before loading any opportunity data", () => {
  const workspace = source("app/workspace/page.tsx");
  const maintenance = workspace.indexOf("AUTHENTICATION_MAINTENANCE");
  const authorization = workspace.indexOf("const access = await authorizeOpportunityPage");
  const dataLoad = workspace.indexOf("await loadAllOpportunities");
  assert.ok(maintenance >= 0 && authorization > maintenance && dataLoad > authorization);
  assert.match(workspace, /reason="maintenance"/);
  assert.match(workspace, /WorkspaceAccessGate/);
  assert.match(workspace, /action="\/auth\/property-identity\/logout"/);
});

test("private workspace routes are noindex and omitted from the public sitemap", () => {
  const config = source("next.config.ts");
  const robots = source("app/robots.ts");
  const sitemap = source("app/sitemap.ts");
  const workspace = source("app/workspace/page.tsx");
  assert.match(config, /\/workspace\/\:path\*/);
  assert.match(robots, /\/workspace/);
  assert.match(workspace, /index: false/);
  assert.doesNotMatch(sitemap, /\$\{base\}\/(?:workspace|sources|opportunities|verification)/);
  assert.match(sitemap, /SITE_URL/);
});

test("metadata uses the production canonical and never a Preview hostname", () => {
  const layout = source("app/layout.tsx");
  const page = source("app/page.tsx");
  const content = source("lib/public-site/content.ts");
  assert.match(content, /https:\/\/landopportunityfinder\.com/);
  assert.doesNotMatch(content, /https:\/\/www\.landopportunityfinder\.com/);
  assert.match(page, /alternates: \{ canonical: "\/" \}/);
  assert.doesNotMatch(`${layout}\n${page}`, /vercel\.app/);
});

test("sign-out clears the access cookie and returns to the public homepage", () => {
  const logout = source("app/auth/property-identity/logout/route.ts");
  assert.match(logout, /NextResponse\.redirect\(new URL\("\/", request\.url\), 303\)/);
  assert.match(logout, /expires: new Date\(0\)/);
});
