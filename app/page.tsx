import Link from "next/link";

import { publicOpportunityDiscovery } from "@/lib/contracts/public-discovery";

export default function Home() {
  return (
    <main className="shell">
      <div className="topbar">
        <div className="brand">Land Opportunity Finder</div>
        <div className="toolbar">
          <Link className="tiny" href="/sources">Public source registry</Link>
          <span className="badge">{publicOpportunityDiscovery.territory}</span>
        </div>
      </div>
      <section className="hero">
        <div className="panel">
          <h1>Find land and property opportunities others miss.</h1>
          <p className="lead">
            Evidence-led opportunity discovery for professional property and land
            teams. Case files, rankings, ownership research and acquisition
            workflows are available only inside an authorised workspace.
          </p>
        </div>
        <div className="panel">
          <span className="eyebrow">Public discovery contract</span>
          <h2>Deliberately limited by design</h2>
          <p>
            Public material is limited to broad territory, planning classification,
            source category and update context. No live case identifiers or
            specialist evidence are published here.
          </p>
          <p className="tiny">Contract {publicOpportunityDiscovery.schemaVersion}</p>
        </div>
      </section>
      <section className="panel">
        <h2>Professional workspace access</h2>
        <p>
          Signed-in workspace members can review opportunity intelligence within
          their authorised tenant. Operator functions require a separate role.
        </p>
      </section>
    </main>
  );
}
