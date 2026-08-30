import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import ProductPreview from "@/components/public-site/ProductPreview";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { AUTHENTICATION_MAINTENANCE_MESSAGE } from "@/lib/auth/authentication-maintenance";

export const metadata: Metadata = { title: "Property opportunity research product", description: "Explore how Land Opportunity Finder helps teams search, review, compare and shortlist possible property and land opportunities.", alternates: { canonical: "/product" } };

export default function ProductPage() {
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Product" }]} /></div><header className="index-hero"><p className="marketing-kicker">Product</p><h1>A private workspace for possible property opportunities.</h1><p>Search records, inspect their sources, compare possible sites and prepare the next investigation without turning early information into a promise.</p></header><section className="public-section product-page-preview"><ProductPreview /></section><section className="public-section three-column-section"><div><p className="marketing-kicker">The working view</p><h2>Useful from the first lead.</h2></div><div className="list-card"><h3>Research</h3><ul><li>Opportunity cards and search</li><li>Source links and dates</li><li>Confidence and missing information</li></ul></div><div className="list-card"><h3>Decisions</h3><ul><li>Side-by-side comparison</li><li>Shortlists with reasons</li><li>Next-step handover</li></ul></div></section><section className="public-section split-intro"><div><p className="marketing-kicker">Private by default</p><h2>Your working record stays in your workspace.</h2></div><div><p className="public-lead">Nothing is made public automatically.</p><p>If sharing helps, the record owner can select a small set of fields for a limited opportunity profile and withdraw it later. Notes, evidence, contacts, ownership investigations, scores and tenant identifiers remain private.</p><Link className="public-text-link" href="/use-cases/share-limited-opportunity-profile">How limited sharing works →</Link></div></section><section className="public-cta"><p className="marketing-kicker">Private workspace</p><h2>Use one private record to explore the workflow.</h2><p>{AUTHENTICATION_MAINTENANCE_MESSAGE}</p><div className="detail-actions"><Link className="public-text-link light-link" href="/contact">Discuss a larger workspace</Link></div></section></article><PublicFooter /></main>;
}
