import type { Metadata } from "next";
import Link from "next/link";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
export const metadata: Metadata = { title: "Terms of Evaluation", description: "Terms for the isolated one-record Land Opportunity Finder self-service evaluation workspace.", alternates: { canonical: "/terms" } };
export default function TermsPage() { return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>Terms of Evaluation</h1><p>Private workspace access is temporarily unavailable while authentication maintenance is completed. When enabled, the evaluation is intended to provide one private personal workspace and one opportunity record. It does not include payment, automatic renewal or access to any existing organisation or portfolio.</p><p>Records and source material may be incomplete, stale, conflicting or unverified. The service does not certify ownership, title, planning prospects, availability, viability, value or investment returns. Specialist review remains necessary.</p></article><PublicFooter /></main>; }
