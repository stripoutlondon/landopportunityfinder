import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers about Land Opportunity Finder, private workspaces, opportunity research, source information and limited sharing.", alternates: { canonical: "/faq" } };
const questions = [
  ["What is Land Opportunity Finder?", "A property and land opportunity research platform for organising possible opportunities, reviewing sources, comparing records and identifying the next investigation."],
  ["Is my first opportunity private?", "Yes. A new record starts private. It is not published or shared automatically."],
  ["Does LOF confirm that a property is available?", "No. A possible opportunity can be useful to investigate without being for sale, vacant or suitable. Those matters require confirmation."],
  ["Which sources can I review?", "A record can refer to public planning and land information, dated observations, company context and owner- or team-supplied material. Each source should be considered for currency and reliability."],
  ["Can I share an opportunity?", "You can deliberately create a limited opportunity profile using selected permitted fields. Private notes, evidence, contacts and investigations remain in the workspace."],
  ["What happens after one record?", "The first record is preserved. Contact us to discuss a team workspace, a pilot or a larger opportunity portfolio."],
];

export default function FAQPage() {
  const data = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} /></div><header className="index-hero"><p className="marketing-kicker">FAQ</p><h1>Questions about the product and the first private record.</h1><p>Clear answers about research, privacy, sharing and what happens when a team needs more.</p></header><section className="public-section faq-section">{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p><Link className="public-text-link" href="/contact">Ask another question →</Link></p></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /></article><PublicFooter /></main>;
}
