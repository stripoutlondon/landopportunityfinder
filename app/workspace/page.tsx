import Link from "next/link";
import type { Metadata } from "next";

import OpportunityExplorer from "@/components/OpportunityExplorer";
import WorkspaceAccessGate from "@/components/WorkspaceAccessGate";
import SelfServiceWorkspace from "@/components/SelfServiceWorkspace";
import { assessOpportunityVerification } from "@/lib/atlas/verification";
import { loadAllOpportunities } from "@/lib/atlas/specialist-data";
import { AUTHENTICATION_MAINTENANCE } from "@/lib/auth/authentication-maintenance";
import { authorizeOpportunityPage } from "@/lib/auth/page-access";
import { getSelfServiceOpportunity } from "@/lib/self-service/opportunities";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Opportunity workspace",
  robots: { index: false, follow: false, nocache: true },
};

export default async function WorkspacePage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  if (AUTHENTICATION_MAINTENANCE) {
    return <WorkspaceAccessGate reason="maintenance" returnTo="/workspace" />;
  }

  const access = await authorizeOpportunityPage();
  if (!access.ok) return <WorkspaceAccessGate reason={access.reason} returnTo="/workspace" />;
  if (access.principal.accessClass === "lof_self_service") {
    const [record, query] = await Promise.all([
      getSelfServiceOpportunity(access.workspaceId, access.principal.subject),
      searchParams,
    ]);
    return <SelfServiceWorkspace record={record} error={query.error} notice={query.notice} />;
  }

  const { opportunities: items, configured, synthetic } = await loadAllOpportunities();
  const mapped = items.filter((item) => item.latitude !== null && item.longitude !== null).length;
  const shortlist = items.filter((item) => assessOpportunityVerification(item).shortlistEligible).length;

  return (
    <main className="shell">
      <div className="topbar">
        <div>
          <Link className="tiny" href="/">← Public homepage</Link>
          <div className="brand">Land Opportunity Finder</div>
        </div>
        <div className="toolbar">
          <Link className="tiny" href="/verification">Acquisition queue</Link>
          <Link className="tiny" href="/sources">Source registry</Link>
          <span className="badge">Hertsmere {synthetic ? "demonstration" : "intelligence"}</span>
          <form action="/auth/property-identity/logout" method="post">
            <button className="button-link workspace-signout" type="submit">Sign out</button>
          </form>
        </div>
      </div>
      <section className="hero">
        <div className="panel">
          <h1>Find land and property opportunities others miss.</h1>
          <p className="lead">
            Explore Hertsmere by location, development capacity, planning position
            and ownership route—then open the evidence behind every lead.
          </p>
        </div>
        <div className="panel metrics">
          <div className="metric"><strong>{items.length}</strong><span>current leads</span></div>
          <div className="metric"><strong>{mapped}</strong><span>sites mapped</span></div>
          <div className="metric"><strong>{shortlist}</strong><span>investigate now</span></div>
        </div>
      </section>
      {!configured ? (
        <div className="panel empty"><h2>The workspace is not connected</h2><p>No opportunity data has been loaded.</p></div>
      ) : items.length === 0 ? (
        <div className="panel empty"><h2>The workspace is ready for its first controlled sync</h2><p>No opportunity records are available.</p></div>
      ) : (
        <OpportunityExplorer items={items} />
      )}
    </main>
  );
}
