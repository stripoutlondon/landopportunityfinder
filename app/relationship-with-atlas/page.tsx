import type { Metadata } from "next";
import Link from "next/link";

import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";

export const metadata: Metadata = { title: "Product access information", description: "A factual note about separate Land Opportunity Finder product access.", alternates: { canonical: "/relationship-with-atlas" }, robots: { index: false, follow: true } };

export default function RelationshipPage() {
  return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>Product access information</h1><p>Land Opportunity Finder is a standalone product with its own private workspaces and customer access.</p><p>Private workspace registration is temporarily unavailable while authentication maintenance is completed. When enabled, LOF registration is limited to the new Land Opportunity Finder workspace associated with that account; it does not join an existing organisation or provide access to another product.</p><p>Contact us if you need help with an existing account or organisation.</p><Link href="/contact">Contact Land Opportunity Finder</Link></article><PublicFooter /></main>;
}
