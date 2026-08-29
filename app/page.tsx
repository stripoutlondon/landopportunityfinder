import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import GoogleSignInButton from "@/components/GoogleSignInButton";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { authorizeOpportunityPage } from "@/lib/auth/page-access";
import { audiences, useCases } from "@/lib/public-site/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Land Opportunity Finder | Evidence-led property opportunity review",
  description:
    "Search, compare and review source-attributed property and land opportunities in a controlled workspace for authorised professionals.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Land Opportunity Finder",
    description:
      "Find and review property opportunities with better evidence in one controlled professional workspace.",
    siteName: "Land Opportunity Finder",
    images: [
      {
        url: "/images/lof-commercial-property-hero.webp",
        width: 1728,
        height: 948,
        alt: "Contemporary commercial buildings in a landscaped UK urban setting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Land Opportunity Finder",
    description: "Evidence-led property opportunity review for authorised teams.",
    images: ["/images/lof-commercial-property-hero.webp"],
  },
};

type HomeProps = {
  searchParams: Promise<{ access?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const [access, query] = await Promise.all([
    authorizeOpportunityPage(),
    searchParams,
  ]);
  const hasWorkspaceAccess = access.ok;
  const signInUnavailable = query.access === "unavailable";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Land Opportunity Finder",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.landopportunityfinder.com/",
    description:
      "A controlled workspace for authorised property professionals to search and review source-attributed property and land opportunities.",
    isPartOf: {
      "@type": "Organization",
      name: "Verified Infrastructure",
    },
  };

  return (
    <main className="marketing-page">
      <PublicHeader hasWorkspaceAccess={hasWorkspaceAccess} />

      <section className="marketing-hero" aria-labelledby="homepage-title">
        <Image
          className="marketing-hero-image"
          src="/images/lof-commercial-property-hero.webp"
          alt="Contemporary commercial buildings in a landscaped UK urban setting; illustrative image only"
          fill
          priority
          sizes="100vw"
        />
        <div className="marketing-hero-shade" aria-hidden="true" />
        <div className="marketing-hero-content">
          <p className="marketing-endorsement">A Verified Infrastructure product</p>
          <h1 id="homepage-title">Find and review property opportunities with better evidence.</h1>
          <p className="marketing-hero-copy">
            Land Opportunity Finder brings source-attributed property and land
            opportunities into one controlled workspace, helping authorised teams
            search, compare and prioritise where further investigation may be worthwhile.
          </p>
          <p className="marketing-registration-note">Google sign-in creates one private personal evaluation workspace. Existing portfolios and Atlas remain separate.</p>
          <div className="marketing-actions">
            {hasWorkspaceAccess ? (
              <Link className="marketing-primary-button" href="/workspace">Open workspace</Link>
            ) : (
              <GoogleSignInButton returnTo="/workspace" />
            )}
            <a className="marketing-text-link" href="#how-it-helps">See how it helps</a>
          </div>
          {signInUnavailable && (
            <p className="marketing-auth-message" role="alert">
              Sign-in could not be completed. Please try again or contact your workspace administrator.
            </p>
          )}
        </div>
        <p className="marketing-image-note">Illustrative property image — no availability is implied.</p>
      </section>

      <section className="marketing-intro" id="how-it-helps" aria-labelledby="how-it-helps-title">
        <div>
          <p className="marketing-kicker">One controlled view</p>
          <h2 id="how-it-helps-title">A clearer place to begin professional investigation.</h2>
        </div>
        <div className="marketing-benefits">
          <article><span>01</span><h3>Search a controlled opportunity portfolio.</h3></article>
          <article><span>02</span><h3>Review sources, evidence and uncertainty.</h3></article>
          <article><span>03</span><h3>Prioritise records for professional investigation.</h3></article>
        </div>
      </section>

      <section className="home-purpose" aria-labelledby="home-purpose-title">
        <div>
          <p className="marketing-kicker">The research layer</p>
          <h2 id="home-purpose-title">Turn a possible site into a better set of questions.</h2>
        </div>
        <div className="home-purpose-copy">
          <p>Opportunity research often begins with a fragment: an address, a planning reference, a visible change, an ownership lead or a colleague&apos;s observation.</p>
          <p>LOF brings those fragments into a source-attributed record, keeps uncertainty visible and helps an authorised reviewer decide which professional investigation should come next.</p>
          <Link className="public-text-link" href="/what-is-land-opportunity-finder">What is Land Opportunity Finder? <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-workflow" aria-labelledby="home-workflow-title">
        <div className="section-heading"><p className="marketing-kicker">How it works</p><h2 id="home-workflow-title">A controlled beginning, not an automated conclusion.</h2><Link className="public-text-link" href="/how-it-works">Explore the full workflow →</Link></div>
        <ol className="home-workflow-steps">
          <li><span>01</span><h3>Capture a candidate.</h3><p>Start privately, without asserting availability or suitability.</p></li>
          <li><span>02</span><h3>Review the evidence.</h3><p>See source references, dates, observations and conflicting signals.</p></li>
          <li><span>03</span><h3>Expose the gaps.</h3><p>Keep ownership, planning, access and viability questions explicit.</p></li>
          <li><span>04</span><h3>Choose the next check.</h3><p>Hand over a bounded brief to the appropriate professional process.</p></li>
        </ol>
      </section>

      <section className="home-audiences" aria-labelledby="home-audiences-title">
        <div className="section-heading light-heading"><p className="marketing-kicker">Built for careful property decisions</p><h2 id="home-audiences-title">Different audiences. One evidence discipline.</h2><Link className="public-text-link" href="/audiences">See all audiences →</Link></div>
        <div className="home-audience-grid">{audiences.map((audience) => <Link key={audience.slug} href={`/audiences/${audience.slug}`}><span>{audience.shortName}</span><strong>{audience.summary}</strong><i aria-hidden="true">→</i></Link>)}</div>
      </section>

      <section className="home-use-cases" aria-labelledby="home-use-cases-title">
        <div className="section-heading"><p className="marketing-kicker">Use cases</p><h2 id="home-use-cases-title">Start with the work that needs doing.</h2><p>Each pathway states the useful output and the decision boundary that remains.</p></div>
        <div className="home-use-case-grid">{useCases.map((useCase, index) => <article key={useCase.slug}><span>{String(index + 1).padStart(2, "0")}</span><h3><Link href={`/use-cases/${useCase.slug}`}>{useCase.title}</Link></h3><p>{useCase.summary}</p><Link className="public-text-link" href={`/use-cases/${useCase.slug}`}>See the workflow →</Link></article>)}</div>
      </section>

      <section className="home-demonstration" aria-labelledby="home-demonstration-title">
        <div className="home-demo-image"><Image src="/images/audiences/developers.png" alt="Illustrative underused UK commercial site used for a synthetic demonstration" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="home-demo-copy"><p className="synthetic-label">Synthetic demonstration — not a live opportunity</p><p className="marketing-kicker">Public profile example</p><h2 id="home-demonstration-title">Riverside Works</h2><p>See how a deliberately limited public projection can describe a research subject without exposing private notes, evidence, contacts, ownership investigations or tenant identifiers.</p><ul><li>General locality only</li><li>Neutral property description</li><li>Explicit limitations and evidence gaps</li></ul><Link className="public-button" href="/profiles/riverside-works-demonstration">View the synthetic profile</Link></div>
      </section>

      <section className="home-boundaries" aria-labelledby="home-boundaries-title">
        <div><p className="marketing-kicker">Public by choice</p><h2 id="home-boundaries-title">The source record stays private.</h2></div>
        <div className="boundary-comparison"><article><h3>A public profile may include</h3><ul><li>An approved headline</li><li>An optional neutral summary</li><li>An optional general locality</li><li>An optional property type</li></ul></article><article><h3>It never exposes</h3><ul><li>Private notes or evidence</li><li>Ownership or contact research</li><li>Scores or tenant identifiers</li><li>Previous or withdrawn versions</li></ul></article></div>
      </section>

      <section className="home-methodology" aria-labelledby="home-methodology-title"><p className="marketing-kicker">Methodology</p><h2 id="home-methodology-title">Sources are attributed. Uncertainty stays visible. Decisions stay human.</h2><p>Public and third-party data can be incomplete, delayed, conflicting or wrong. LOF can organise that evidence; it cannot guarantee it.</p><Link className="public-text-link" href="/methodology">Review the methodology →</Link></section>

      <section className="home-products" aria-labelledby="home-products-title"><div><p className="marketing-kicker">Separate products, explicit entitlement</p><h2 id="home-products-title">LOF does not quietly become Atlas.</h2></div><div><p>Google registration creates a new isolated LOF evaluation workspace. It does not join an existing organisation, reveal the internal LOF portfolio or grant access to Atlas or Atlas Opportunities.</p><Link className="public-text-link" href="/relationship-with-atlas">Understand the product relationship →</Link></div></section>

      <section className="marketing-limitation" id="principles" aria-labelledby="principles-title">
        <p className="marketing-kicker">Built for responsible review</p>
        <h2 id="principles-title">Evidence supports decisions. It does not replace professional judgement.</h2>
        <p>
          Records and scores support investigation. They do not certify ownership,
          planning status, availability, value or investment suitability.
        </p>
      </section>

      <section className="home-final-cta"><p className="marketing-kicker">Private evaluation</p><h2>Begin with one record and a clear boundary.</h2><p>No payment, automatic subscription or renewal is created. Contact us if your review needs a broader controlled workspace.</p>{hasWorkspaceAccess ? <Link className="public-button light" href="/workspace">Open workspace</Link> : <GoogleSignInButton returnTo="/workspace" />}</section>

      <PublicFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  );
}
