import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { audiences } from "@/lib/public-site/content";

export const metadata: Metadata = {
  title: "Who Land Opportunity Finder is for",
  description: "Explore Land Opportunity Finder for developers, investors, agents, advisers, planning consultants, asset managers, landowners, local authorities and multi-site occupiers.",
  alternates: { canonical: "/audiences" },
};

export default function AudiencesPage() {
  return (
    <main className="public-page"><PublicHeader /><article>
      <div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Audiences" }]} /></div>
      <header className="index-hero"><p className="marketing-kicker">Who it is for</p><h1>Property research shaped around the work your team needs to do.</h1><p>From finding possible sites to reviewing a portfolio, LOF keeps the useful sources, open questions and next action in one readable place.</p></header>
      <section className="public-section audience-index-grid" aria-label="Audience pages">
        {audiences.map((audience) => <article key={audience.slug} className="audience-card"><Link href={`/audiences/${audience.slug}`} className="audience-card-media"><Image src={audience.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></Link><div><p className="marketing-kicker">For {audience.shortName}</p><h2><Link href={`/audiences/${audience.slug}`}>{audience.name}</Link></h2><p>{audience.summary}</p><Link className="public-text-link" href={`/audiences/${audience.slug}`}>Explore this audience <span aria-hidden="true">→</span></Link></div></article>)}
      </section>
      <section className="public-cta"><p className="marketing-kicker">Your team</p><h2>Need a pilot or a larger property portfolio?</h2><p>Tell us about the sites, people and research workflow you want to bring together.</p><Link className="public-button light" href="/contact">Contact us</Link></section>
    </article><PublicFooter /></main>
  );
}
