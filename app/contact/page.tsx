import type { Metadata } from "next";
import Link from "next/link";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
export const metadata: Metadata = { title: "Contact", description: "Contact the Verified Infrastructure team about Land Opportunity Finder access, upgrades, data export or account deletion.", alternates: { canonical: "/contact" } };
export default function ContactPage() { return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>Contact Land Opportunity Finder</h1><p>Contact the Verified Infrastructure team for access support, an upgrade request, data export or account deletion.</p><a href="mailto:info@stripoutlondon.co.uk">info@stripoutlondon.co.uk</a></article><PublicFooter /></main>; }
