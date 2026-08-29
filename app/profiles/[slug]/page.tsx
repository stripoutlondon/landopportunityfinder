import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { getPublishedSelfServiceProfile } from "@/lib/self-service/opportunities";

export const dynamic = "force-dynamic";

const DEMONSTRATION_SLUG = "riverside-works-demonstration";
const demonstration = {
  public_headline: "Riverside Works",
  public_summary: "An illustrative former workshop yard presented to demonstrate a deliberately limited public property projection.",
  public_locality: "Illustrative West Midlands district",
  public_property_type: "Former workshop yard",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profile = slug === DEMONSTRATION_SLUG ? demonstration : await getPublishedSelfServiceProfile(slug);
  if (!profile) return { title: "Profile not found", robots: { index: false, follow: false } };
  const noindex = process.env.VERCEL_ENV !== "production" || process.env.PUBLIC_PROFILE_INDEXING_ENABLED !== "true";
  return {
    title: String(profile.public_headline),
    description: profile.public_summary ? String(profile.public_summary).slice(0, 160) : "A deliberately published Land Opportunity Finder profile.",
    alternates: { canonical: `/profiles/${slug}` },
    robots: noindex ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
  };
}

export default async function PublicProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const isDemonstration = slug === DEMONSTRATION_SLUG;
  const profile = isDemonstration ? demonstration : await getPublishedSelfServiceProfile(slug);
  if (!profile) notFound();
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Public profiles", href: "/how-it-works" }, { label: String(profile.public_headline) }]} /></div><header className="profile-hero"><div><p className="marketing-kicker">{isDemonstration ? "Synthetic public profile" : "Owner-approved public projection"}</p><h1>{String(profile.public_headline)}</h1>{profile.public_summary ? <p>{String(profile.public_summary)}</p> : null}</div><div className="profile-hero-image"><Image src={isDemonstration ? "/images/audiences/developers.png" : "/images/lof-commercial-property-hero.webp"} alt={isDemonstration ? "Illustrative underused commercial property" : "Illustrative commercial property context"} fill priority sizes="(max-width: 900px) 100vw, 48vw" /></div></header>{isDemonstration ? <p className="synthetic-profile-banner">This entire record is synthetic. It does not describe a real property or opportunity.</p> : null}<section className="public-section profile-projection"><div><p className="marketing-kicker">Approved public fields</p><h2>A deliberately limited view.</h2></div><dl>{profile.public_locality ? <div><dt>General locality</dt><dd>{String(profile.public_locality)}</dd></div> : null}{profile.public_property_type ? <div><dt>Property type</dt><dd>{String(profile.public_property_type).replaceAll("_", " ")}</dd></div> : null}</dl></section>{isDemonstration ? <section className="public-section two-card-section"><div className="list-card"><h2>Indicative signals</h2><ul><li>Low-intensity use observed</li><li>Mixed-use context nearby</li><li>Historic planning-reference lead</li></ul></div><div className="list-card"><h2>Evidence gaps</h2><ul><li>Ownership and title not verified</li><li>Availability not established</li><li>No planning, viability or value assessment</li></ul></div></section> : null}<section className="limitation-panel"><p className="marketing-kicker">Important limitation</p><h2>This is not a listing or certification.</h2><p>This limited profile does not certify ownership, title, planning prospects, availability, viability, value or investment returns. Supporting records may be incomplete, stale, conflicting or unverified.</p></section><section className="public-section profile-next"><p>Private source evidence, notes, contacts, ownership investigations, scores and tenant identifiers are not part of this projection.</p><Link className="public-text-link" href="/use-cases/publish-controlled-profile">How controlled publication works →</Link></section></article><PublicFooter /></main>;
}
