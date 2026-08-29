import type { Metadata } from "next";
import Link from "next/link";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
export const metadata: Metadata = { title: "A Verified Infrastructure product", description: "How Land Opportunity Finder sits within Verified Infrastructure while remaining access-separated from Atlas.", alternates: { canonical: "/verified-infrastructure" } };
export default function VerifiedInfrastructurePage() { return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>A Verified Infrastructure product</h1><p>Land Opportunity Finder is the standalone opportunity-discovery product. Approved opportunity information may be consumed through the bounded Atlas Opportunities module, but self-service registration does not grant Atlas access.</p></article><PublicFooter /></main>; }
