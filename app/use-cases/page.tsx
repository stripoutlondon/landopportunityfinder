import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { useCases } from "@/lib/public-site/content";

export const metadata: Metadata = {
  title: "Property research use cases",
  description: "See how Land Opportunity Finder supports controlled discovery, evidence review, due-diligence planning, specialist handover, public profiles and auditable research.",
  alternates: { canonical: "/use-cases" },
};

export default function UseCasesPage() {
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Use cases" }]} /></div><header className="index-hero"><p className="marketing-kicker">Use cases</p><h1>Start with a research question, not a promise.</h1><p>These workflows show how an early property signal becomes a traceable record, an evidence-gap list and a proportionate next investigation.</p></header><section className="public-section use-case-index-grid">{useCases.map((useCase, index) => <article key={useCase.slug} className="use-case-card"><div className="use-case-card-media"><Image src={useCase.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div><span className="card-number">{String(index + 1).padStart(2, "0")}</span><h2><Link href={`/use-cases/${useCase.slug}`}>{useCase.title}</Link></h2><p>{useCase.summary}</p><Link className="public-text-link" href={`/use-cases/${useCase.slug}`}>See the workflow <span aria-hidden="true">→</span></Link></div></article>)}</section></article><PublicFooter /></main>;
}
