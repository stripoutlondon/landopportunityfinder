import type { Metadata } from "next";
import Link from "next/link";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
export const metadata: Metadata = { title: "A Verified Infrastructure product", description: "Land Opportunity Finder is developed and operated as a Verified Infrastructure product.", alternates: { canonical: "/verified-infrastructure" } };
export default function VerifiedInfrastructurePage() { return <main className="public-page"><PublicHeader /><article className="legal-page"><Link href="/">← Home</Link><h1>A Verified Infrastructure product</h1><p>Land Opportunity Finder is developed and operated as a Verified Infrastructure product. Its purpose is to help authorised users organise possible property and land opportunities, review sources and decide what to investigate next.</p><p>Account access, private workspaces and opportunity records are separated by organisation. A public opportunity profile is available only when its owner deliberately selects and publishes permitted fields.</p></article><PublicFooter /></main>; }
