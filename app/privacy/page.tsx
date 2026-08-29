import type { Metadata } from "next";
import Link from "next/link";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
export const metadata: Metadata = { title: "Privacy Notice", description: "How Land Opportunity Finder handles account identity, workspace information, private records and supervised data requests.", alternates: { canonical: "/privacy" } };
export default function PrivacyPage() { return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>Privacy Notice</h1><p>Land Opportunity Finder uses account identity and workspace information to provide access to your private workspace. Opportunity records are not public unless you deliberately create a limited shared profile from selected fields.</p><p>OAuth tokens and passwords are not stored by Land Opportunity Finder. Account export and deletion are currently supervised support processes; contact us to request either.</p><Link href="/contact">Contact support</Link></article><PublicFooter /></main>; }
