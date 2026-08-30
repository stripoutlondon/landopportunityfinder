import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";

export const metadata: Metadata = {
  title: "Research sources and boundaries",
  description: "How Land Opportunity Finder handles public records, observations, third-party information, user material, source dates and uncertainty.",
  alternates: { canonical: "/research-sources" },
};

export default function ResearchSourcesPage() {
  return (
    <main className="public-page"><PublicHeader /><article>
      <div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Research sources" }]} /></div>
      <header className="index-hero"><p className="marketing-kicker">Research sources</p><h1>Keep useful information connected to its origin and limits.</h1><p>LOF can organise source references for early property research. Inclusion does not make a source current, complete or authoritative.</p></header>
      <section className="public-section methodology-grid">
        <article><span>01</span><h2>Official public records</h2><p>Planning, land, company and other official-source references may provide useful context. Their coverage, status and update cycle must still be checked at source.</p></article>
        <article><span>02</span><h2>Dated observations</h2><p>Site and locality observations describe what a reviewer recorded at a point in time. They do not establish occupation, availability, condition or rights.</p></article>
        <article><span>03</span><h2>Third-party information</h2><p>Published datasets and external material may be incomplete, delayed, licensed or wrong. LOF records provenance rather than treating aggregation as verification.</p></article>
        <article><span>04</span><h2>User and team material</h2><p>Authorised users may add leads, notes and documents to a private workspace. That material is not a public source and is not exposed through public discovery.</p></article>
        <article><span>05</span><h2>Inference and priority</h2><p>A signal, comparison or score can help decide what to investigate next. It is not proof, a valuation, investment advice or a forecast.</p></article>
        <article><span>06</span><h2>Current checks</h2><p>Ownership, title, availability, planning, access, constraints, viability, value and investment suitability require appropriate current checks and professional advice.</p></article>
      </section>
      <section className="limitation-panel"><p className="marketing-kicker">Public versus private</p><h2>Source transparency does not mean publishing the research record.</h2><p>Private evidence, contacts, ownership investigations, scores, working notes and tenant identifiers remain workspace-bound. Only deliberately selected permitted fields can appear in an approved shared profile.</p><p><Link className="public-text-link light-link" href="/methodology">Read the methodology →</Link></p></section>
    </article><PublicFooter /></main>
  );
}
