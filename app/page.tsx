import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import GoogleSignInButton from "@/components/GoogleSignInButton";
import { authorizeOpportunityPage } from "@/lib/auth/page-access";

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
      <header className="marketing-header">
        <Link className="marketing-wordmark" href="/" aria-label="Land Opportunity Finder home">
          <span className="marketing-mark" aria-hidden="true">LF</span>
          <span>Land Opportunity Finder</span>
        </Link>
        <nav className="marketing-nav" aria-label="Primary navigation">
          <a href="#how-it-helps">How it helps</a>
          <a href="#principles">Principles</a>
          {hasWorkspaceAccess ? (
            <Link className="marketing-nav-action" href="/workspace">Open workspace</Link>
          ) : (
            <Link className="marketing-nav-action" href="/auth/property-identity/start?returnTo=%2Fworkspace">
              Sign in
            </Link>
          )}
        </nav>
      </header>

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

      <section className="marketing-limitation" id="principles" aria-labelledby="principles-title">
        <p className="marketing-kicker">Built for responsible review</p>
        <h2 id="principles-title">Evidence supports decisions. It does not replace professional judgement.</h2>
        <p>
          Records and scores support investigation. They do not certify ownership,
          planning status, availability, value or investment suitability.
        </p>
      </section>

      <footer className="marketing-footer">
        <div><strong>Land Opportunity Finder</strong><Link href="/verified-infrastructure">A Verified Infrastructure product</Link></div>
        <nav aria-label="Legal and contact">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <small>© 2026 Land Opportunity Finder. Self-service evaluation access is isolated and limited to one record.</small>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  );
}
