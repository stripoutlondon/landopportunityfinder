import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { audiences } from "@/lib/public-site/content";

export const metadata: Metadata = {
  title: "Who Land Opportunity Finder is for",
  description: "Explore evidence-led property research workflows for property professionals, councils, utilities, developers, investors, landowners, advisors, housing providers, lenders and insurers.",
  alternates: { canonical: "/audiences" },
};

export default function AudiencesPage() {
  return (
    <main className="public-page"><PublicHeader /><article>
      <div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Audiences" }]} /></div>
      <header className="index-hero"><p className="marketing-kicker">Who it is for</p><h1>Property research for different professional decisions.</h1><p>Each audience begins with a different question. LOF keeps sources, uncertainty and the boundary to professional judgement visible across all of them.</p></header>
      <section className="public-section audience-index-grid" aria-label="Audience pages">
        {audiences.map((audience) => <article key={audience.slug} className="audience-card"><Link href={`/audiences/${audience.slug}`} className="audience-card-media"><Image src={audience.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></Link><div><p className="marketing-kicker">For {audience.shortName}</p><h2><Link href={`/audiences/${audience.slug}`}>{audience.name}</Link></h2><p>{audience.summary}</p><Link className="public-text-link" href={`/audiences/${audience.slug}`}>Explore this audience <span aria-hidden="true">→</span></Link></div></article>)}
      </section>
      <section className="limitation-panel"><p className="marketing-kicker">A shared principle</p><h2>Different questions; the same evidence discipline.</h2><p>LOF helps organise early investigation. It does not replace statutory processes, professional appointments, legal work, valuation, engineering, underwriting or investment governance.</p></section>
    </article><PublicFooter /></main>
  );
}
