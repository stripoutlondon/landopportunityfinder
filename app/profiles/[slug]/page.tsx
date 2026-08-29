import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublishedSelfServiceProfile } from "@/lib/self-service/opportunities";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getPublishedSelfServiceProfile(slug);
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
  const profile = await getPublishedSelfServiceProfile(slug);
  if (!profile) notFound();
  return <main className="legal-page public-profile-page"><Link href="/">← Land Opportunity Finder</Link><p className="marketing-kicker">Owner-approved public projection</p><h1>{String(profile.public_headline)}</h1>{profile.public_summary ? <p>{String(profile.public_summary)}</p> : null}<dl>{profile.public_locality ? <div><dt>Locality</dt><dd>{String(profile.public_locality)}</dd></div> : null}{profile.public_property_type ? <div><dt>Property type</dt><dd>{String(profile.public_property_type).replaceAll("_", " ")}</dd></div> : null}</dl><p className="constraint-warning">This limited profile does not certify ownership, title, planning prospects, availability, viability, value or investment returns. Supporting records may be incomplete, stale, conflicting or unverified.</p></main>;
}
