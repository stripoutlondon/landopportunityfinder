import Image from "next/image";
import Link from "next/link";

import type { Audience } from "@/lib/public-site/content";
import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import SyntheticExample from "@/components/public-site/SyntheticExample";
import { AUTHENTICATION_MAINTENANCE_MESSAGE } from "@/lib/auth/authentication-maintenance";

export default function AudiencePage({ audience }: { audience: Audience }) {
  return (
    <main className="public-page">
      <PublicHeader />
      <article>
        <div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Audiences", href: "/audiences" }, { label: audience.name }]} /></div>
        <header className="detail-hero">
          <div className="detail-hero-copy">
            <p className="marketing-kicker">Land Opportunity Finder for</p>
            <h1>{audience.name}</h1>
            <p>{audience.summary}</p>
            <p className="marketing-auth-message">{AUTHENTICATION_MAINTENANCE_MESSAGE}</p>
            <div className="detail-actions"><Link className="public-text-link" href="/use-cases">Explore use cases</Link></div>
          </div>
          <figure className="detail-hero-media">
            <Image src={audience.image} alt={audience.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            <figcaption>Original illustrative image. No availability or outcome is implied.</figcaption>
          </figure>
        </header>

        <section className="public-section split-intro">
          <div><p className="marketing-kicker">The starting problem</p><h2>Bring the early research into focus.</h2></div>
          <p className="public-lead">{audience.problem}</p>
        </section>

        <section className="public-section three-column-section" aria-labelledby="audience-helps">
          <div><p className="marketing-kicker">Where it helps</p><h2 id="audience-helps">Move from scattered clues to a useful next step.</h2></div>
          <ListCard title="How LOF helps" items={audience.helps} />
          <ListCard title="Typical research" items={audience.research} />
        </section>

        <section className="public-section fit-grid" aria-labelledby="fit-title">
          <div><p className="marketing-kicker">Best fit</p><h2 id="fit-title">Use it for early research and handover.</h2></div>
          <ListCard title="Well suited to" items={audience.fitFor} />
          <ListCard title="Not a replacement for" items={audience.notFor} />
        </section>

        <section className="public-section workflow-section" aria-labelledby="workflow-title">
          <p className="marketing-kicker">Typical workflow</p>
          <h2 id="workflow-title">From possible site to next investigation.</h2>
          <ol className="numbered-steps">{audience.workflow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol>
        </section>

        <div className="public-shell"><SyntheticExample example={audience.example} /></div>

        <section className="limitation-panel"><p className="marketing-kicker">Important limitation</p><h2>Evidence quality remains visible.</h2><p>{audience.limitation}</p></section>
        <RelatedLinks currentSlug={audience.slug} />
      </article>
      <PublicFooter />
    </main>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return <div className="list-card"><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>;
}

function RelatedLinks({ currentSlug }: { currentSlug: string }) {
  const links = currentSlug === "property-developers"
    ? [["Compare possible sites", "/use-cases/compare-shortlist-possible-sites"], ["Review our methodology", "/methodology"]]
    : [["Review opportunity evidence", "/use-cases/review-opportunity-evidence"], ["See how LOF works", "/how-it-works"]];
  return <nav className="related-links" aria-label="Related pages">{links.map(([label, href]) => <Link key={href} href={href}>{label}<span aria-hidden="true">→</span></Link>)}</nav>;
}
