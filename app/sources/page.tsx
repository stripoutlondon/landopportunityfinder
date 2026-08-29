import Link from "next/link";
import type { Metadata } from "next";

import WorkspaceAccessGate from "@/components/WorkspaceAccessGate";
import { authorizeOpportunityPage } from "@/lib/auth/page-access";
import { hertsmereSources } from "@/lib/atlas/sources";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Source registry",
  robots: { index: false, follow: false, nocache: true },
};

export default async function SourcesPage() {
  const access = await authorizeOpportunityPage();
  if (!access.ok) return <WorkspaceAccessGate reason={access.reason} returnTo="/sources" />;

  return (
    <main className="shell">
      <div className="topbar">
        <div><Link className="tiny" href="/workspace">← Opportunity dashboard</Link><h1>Source registry</h1></div>
        <span className="badge">Hertsmere</span>
      </div>
      <div className="panel">
        <table className="table">
          <thead><tr><th>Source</th><th>Category</th><th>Authority</th><th>Refresh</th><th>Status</th></tr></thead>
          <tbody>{hertsmereSources.map((source) => (
            <tr key={source.slug}>
              <td><strong>{source.name}</strong><div className="tiny">{source.description}</div></td>
              <td>{source.category}</td><td>{source.authority}</td><td>{source.refreshCadence}</td>
              <td><span className="badge">{source.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </main>
  );
}
