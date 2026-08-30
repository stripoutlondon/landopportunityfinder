import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import GoogleSignInButton from "@/components/GoogleSignInButton";
import ProductPreview from "@/components/public-site/ProductPreview";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { authorizeOpportunityPage } from "@/lib/auth/page-access";
import { audiences, CATEGORY_DESCRIPTION, SITE_URL, useCases } from "@/lib/public-site/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Land Opportunity Finder | Property and land opportunity research",
  description: CATEGORY_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "Land Opportunity Finder", description: CATEGORY_DESCRIPTION, siteName: "Land Opportunity Finder", images: [{ url: "/images/lof-commercial-property-hero.webp", width: 1728, height: 948, alt: "Contemporary commercial buildings in a landscaped UK urban setting" }] },
  twitter: { card: "summary_large_image", title: "Land Opportunity Finder", description: CATEGORY_DESCRIPTION, images: ["/images/lof-commercial-property-hero.webp"] },
};

type HomeProps = { searchParams: Promise<{ access?: string }> };
const featuredAudienceSlugs = new Set(["property-developers", "property-investors-acquisition-teams", "land-development-agents", "asset-managers-portfolio-owners"]);
const featuredUseCaseSlugs = new Set(["find-underused-commercial-property", "review-opportunity-evidence", "compare-shortlist-possible-sites", "prepare-specialist-handover"]);

export default async function Home({ searchParams }: HomeProps) {
  const [access, query] = await Promise.all([authorizeOpportunityPage(), searchParams]);
  const hasWorkspaceAccess = access.ok;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Land Opportunity Finder", description: CATEGORY_DESCRIPTION, publisher: { "@id": `${SITE_URL}/#operator` } },
      { "@type": "SoftwareApplication", "@id": `${SITE_URL}/#product`, name: "Land Opportunity Finder", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${SITE_URL}/`, description: CATEGORY_DESCRIPTION, publisher: { "@id": `${SITE_URL}/#operator` } },
      { "@type": "Organization", "@id": `${SITE_URL}/#operator`, name: "Verified Infrastructure", url: `${SITE_URL}/verified-infrastructure` },
    ],
  };
  const featuredAudiences = audiences.filter(({ slug }) => featuredAudienceSlugs.has(slug));
  const featuredUseCases = useCases.filter(({ slug }) => featuredUseCaseSlugs.has(slug));

  return (
    <main className="marketing-page">
      <PublicHeader hasWorkspaceAccess={hasWorkspaceAccess} />
      <section className="marketing-hero" aria-labelledby="homepage-title">
        <Image className="marketing-hero-image" src="/images/lof-commercial-property-hero.webp" alt="Contemporary commercial buildings in a landscaped UK urban setting; illustrative image only" fill priority sizes="100vw" />
        <div className="marketing-hero-shade" aria-hidden="true" />
        <div className="marketing-hero-content">
          <p className="marketing-endorsement">A Verified Infrastructure product</p>
          <h1 id="homepage-title">Find and review property opportunities with better evidence.</h1>
          <p className="marketing-hero-copy">Bring property and land opportunities into one private workspace. Review the available evidence, compare possible sites and decide which opportunities deserve further investigation.</p>
          <p className="marketing-registration-note">Start with one private opportunity record. No payment or subscription is created.</p>
          <div className="marketing-actions">{hasWorkspaceAccess ? <Link className="marketing-primary-button" href="/workspace">Open workspace</Link> : <GoogleSignInButton returnTo="/workspace" />}<a className="marketing-text-link" href="#product-preview">See the product</a></div>
          {query.access === "unavailable" ? <p className="marketing-auth-message" role="alert">Sign-in could not be completed. Please try again or contact us.</p> : null}
        </div>
        <p className="marketing-image-note">Illustrative property image — no availability is implied.</p>
      </section>

      <section className="marketing-intro" aria-labelledby="value-title">
        <div><p className="marketing-kicker">A clearer opportunity pipeline</p><h2 id="value-title">Know why a site is worth another look.</h2></div>
        <div className="marketing-benefits"><article><span>01</span><h3>Keep possible sites, source links and review dates together.</h3></article><article><span>02</span><h3>Compare opportunities without hiding missing information.</h3></article><article><span>03</span><h3>Turn research into a practical next investigation.</h3></article></div>
      </section>

      <section className="home-purpose" aria-labelledby="signals-title">
        <div><p className="marketing-kicker">Signals and sources</p><h2 id="signals-title">Start with the clue. Keep the source.</h2></div>
        <div className="home-purpose-copy"><p>Possible opportunities emerge from many places: planning references, brownfield information, property observations, company context, local knowledge and a colleague&apos;s lead.</p><p>LOF gives those fragments a consistent home, including where they came from, when they were reviewed and what remains uncertain.</p><Link className="public-text-link" href="/what-is-land-opportunity-finder">What is Land Opportunity Finder? <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-product" id="product-preview" aria-labelledby="product-title">
        <div className="section-heading"><p className="marketing-kicker">Product</p><h2 id="product-title">A working view of possible opportunities.</h2><Link className="public-text-link" href="/product">Explore the product →</Link></div>
        <p className="home-product-intro">Search records, review evidence, compare possible sites, build a shortlist and prepare the next handover. The interface below uses synthetic data.</p>
        <ProductPreview />
      </section>

      <section className="home-workflow" aria-labelledby="workflow-title">
        <div className="section-heading"><p className="marketing-kicker">How it works</p><h2 id="workflow-title">From possible site to next investigation.</h2><Link className="public-text-link" href="/how-it-works">Explore the full workflow →</Link></div>
        <ol className="home-workflow-steps"><li><span>01</span><h3>Save an opportunity.</h3><p>Begin privately with the address, lead or observation you already have.</p></li><li><span>02</span><h3>Review its sources.</h3><p>See dates, observations, useful signals and conflicting information.</p></li><li><span>03</span><h3>Compare and shortlist.</h3><p>Put records side by side and record why some deserve more work.</p></li><li><span>04</span><h3>Choose the next check.</h3><p>Prepare the question and context for the right adviser or internal team.</p></li></ol>
      </section>

      <section className="home-audiences" aria-labelledby="audiences-title">
        <div className="section-heading light-heading"><p className="marketing-kicker">Who it&apos;s for</p><h2 id="audiences-title">Built around real property research work.</h2><Link className="public-text-link" href="/audiences">See all nine audiences →</Link></div>
        <div className="home-featured-audiences">{featuredAudiences.map((audience) => <Link key={audience.slug} href={`/audiences/${audience.slug}`}><div className="featured-audience-image"><Image src={audience.image} alt="" fill sizes="(max-width: 680px) 100vw, 25vw" /></div><div><span>{audience.shortName}</span><strong>{audience.summary}</strong><i aria-hidden="true">→</i></div></Link>)}</div>
      </section>

      <section className="home-use-cases" aria-labelledby="use-cases-title">
        <div className="section-heading"><p className="marketing-kicker">Use cases</p><h2 id="use-cases-title">Start with the job that needs doing.</h2><Link className="public-text-link" href="/use-cases">See all use cases →</Link></div>
        <div className="home-use-case-grid featured-use-cases">{featuredUseCases.map((useCase, index) => <article key={useCase.slug}><span>{String(index + 1).padStart(2, "0")}</span><h3><Link href={`/use-cases/${useCase.slug}`}>{useCase.title}</Link></h3><p>{useCase.summary}</p><Link className="public-text-link" href={`/use-cases/${useCase.slug}`}>See the workflow →</Link></article>)}</div>
      </section>

      <section className="home-demonstration" aria-labelledby="riverside-title">
        <div className="home-demo-image"><Image src="/images/audiences/developers.png" alt="Illustrative underused UK commercial site used for a synthetic demonstration" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="home-demo-copy"><p className="synthetic-label">Synthetic demonstration — not a live opportunity</p><p className="marketing-kicker">Worked example</p><h2 id="riverside-title">Riverside Works</h2><p>Why it was flagged: low-intensity use, nearby mixed-use change and a historic planning-reference lead appeared in the same review.</p><ul><li>Three dated source entries</li><li>Medium confidence, with missing ownership information</li><li>Shortlisted for title, occupation and planning checks</li></ul><Link className="public-button" href="/profiles/riverside-works-demonstration">See the complete worked example</Link></div>
      </section>

      <section className="home-boundaries" aria-labelledby="privacy-title"><div><p className="marketing-kicker">Privacy and sharing</p><h2 id="privacy-title">Private first. Shared only by choice.</h2></div><div className="boundary-comparison"><article><h3>Your private workspace can hold</h3><ul><li>Source links and working notes</li><li>Ownership and contact research</li><li>Comparisons, confidence and next actions</li></ul></article><article><h3>A limited shared profile may show</h3><ul><li>An approved headline and summary</li><li>A general locality and property type</li><li>Only fields deliberately selected by the owner</li></ul></article></div></section>

      <section className="home-methodology" aria-labelledby="method-title"><p className="marketing-kicker">Methodology</p><h2 id="method-title">Sources are attributed. Uncertainty stays visible. Your team decides what happens next.</h2><p>Public and third-party information can be incomplete, delayed, conflicting or wrong. LOF helps reviewers see that context and define the next check.</p><Link className="public-text-link" href="/methodology">Review the methodology →</Link></section>

      <section className="home-offer" aria-labelledby="offer-title"><div><p className="marketing-kicker">Start with one opportunity</p><h2 id="offer-title">Try the private workspace with a real research question.</h2><p>Sign in with Google to create one private workspace and review one opportunity record. No card, automatic subscription or renewal. Nothing is public unless you choose to share selected fields.</p>{hasWorkspaceAccess ? <Link className="public-button" href="/workspace">Open workspace</Link> : <GoogleSignInButton returnTo="/workspace" />}</div><aside><strong>Need more?</strong><p>Talk to us about a team workspace, a pilot or a larger opportunity portfolio.</p><Link className="public-text-link" href="/contact">Contact us →</Link></aside></section>

      <section className="home-faq" aria-labelledby="faq-title"><div><p className="marketing-kicker">Frequently asked questions</p><h2 id="faq-title">A practical place to start.</h2></div><div><details><summary>Is my first opportunity private?</summary><p>Yes. New records start private and sharing requires a deliberate separate action.</p></details><details><summary>Does LOF say a property is available?</summary><p>No. LOF organises research signals; availability and authority to transact require confirmation.</p></details><details><summary>What happens after one record?</summary><p>Your first record remains available. Contact us to discuss a team workspace, pilot or larger portfolio.</p></details><Link className="public-text-link" href="/faq">Read all frequently asked questions →</Link></div></section>

      <PublicFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
