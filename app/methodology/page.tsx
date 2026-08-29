import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";

export const metadata: Metadata = { title: "Evidence methodology", description: "How Land Opportunity Finder records sources, observations, uncertainty, public projections and professional decision boundaries.", alternates: { canonical: "/methodology" } };

export default function MethodologyPage() {
  const faq = [
    { q: "Does LOF verify ownership?", a: "No. It may hold carefully labelled ownership leads, but title and authority to transact require appropriate legal and source verification." },
    { q: "Does a score prove an opportunity is good?", a: "No. A prioritisation signal can support review, but it is not a valuation, recommendation or prediction." },
    { q: "Can private evidence appear on a public profile?", a: "No. Public profiles use a separate, bounded projection containing only deliberately selected permitted fields." },
    { q: "How current are sources?", a: "Each source can have its own update cycle. LOF records source and review context, but users must consider delay, conflict and incompleteness." },
  ];
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Methodology" }]} /></div><header className="index-hero"><p className="marketing-kicker">Methodology</p><h1>Evidence first. Uncertainty intact.</h1><p>LOF is designed to help professionals begin an investigation with a traceable record—not to manufacture certainty from incomplete property data.</p></header><section className="public-section methodology-grid"><Method number="01" title="Attribute the source" body="A signal should identify where it came from and when it was reviewed. A source link is useful context, not automatic validation." /><Method number="02" title="Separate observation from inference" body="What was observed, what a source states and what a reviewer infers should remain distinguishable." /><Method number="03" title="Preserve disagreement" body="Conflicting or stale records should be visible. The interface should not silently choose the most convenient version." /><Method number="04" title="State what is missing" body="Evidence gaps are part of the record. They help define the next professional or statutory check." /><Method number="05" title="Minimise public projection" body="A private source record is never made public wholesale. Only selected permitted fields form the public projection." /><Method number="06" title="Keep the human decision" body="Prioritisation supports review. It never replaces accountable judgement, advice or governance." /></section><section className="limitation-panel"><p className="marketing-kicker">Data quality</p><h2>Public and third-party sources can be incomplete, delayed, conflicting or wrong.</h2><p>LOF can make provenance and gaps easier to inspect. It cannot guarantee source accuracy, coverage, currency or legal effect.</p></section><section className="public-section faq-section"><p className="marketing-kicker">Questions</p><h2>Common methodology questions.</h2>{faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p><Link className="public-text-link" href="/contact">Ask about the methodology →</Link></p></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} /></article><PublicFooter /></main>;
}

function Method({ number, title, body }: { number: string; title: string; body: string }) { return <article><span>{number}</span><h2>{title}</h2><p>{body}</p></article>; }
