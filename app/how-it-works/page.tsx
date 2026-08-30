import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import { AUTHENTICATION_MAINTENANCE_MESSAGE } from "@/lib/auth/authentication-maintenance";

export const metadata: Metadata = { title: "How Land Opportunity Finder works", description: "See how LOF turns early property signals into source-attributed research records, comparisons and clear next investigations.", alternates: { canonical: "/how-it-works" } };

const steps = [
  ["Save", "Start a private record for a possible property or land opportunity."],
  ["Review", "Bring source references, observations and dates into one consistent view."],
  ["Compare", "See useful signals and missing information across possible sites."],
  ["Investigate", "Choose the next check and prepare the relevant context for the right person."],
];

export default function HowItWorksPage() {
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How it works" }]} /></div><header className="index-hero"><p className="marketing-kicker">How it works</p><h1>From a possible site to the next investigation.</h1><p>LOF makes the beginning of a property review easier to understand: what was found, which sources support it, how it compares and what should happen next.</p></header><section className="public-section workflow-section"><ol className="numbered-steps large-steps">{steps.map(([title, body], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{body}</p></div></li>)}</ol></section><section className="public-section two-card-section"><div className="list-card"><p className="marketing-kicker">In the workspace</p><h2>The complete research record.</h2><ul><li>Source links, dates and observations</li><li>Comparisons, confidence and questions</li><li>Private notes and next actions</li></ul></div><div className="list-card dark-card"><p className="marketing-kicker">If you choose to share</p><h2>A much smaller profile.</h2><ul><li>Approved headline and summary</li><li>Optional general locality</li><li>Optional property type</li></ul></div></section><section className="public-section split-intro"><div><p className="marketing-kicker">Important context</p><h2>Early research can be useful without being complete.</h2></div><div><p className="public-lead">Source dates, disagreement and missing information stay visible.</p><p>Ownership, title, planning, availability, viability and value still require the appropriate current checks and advice.</p></div></section><section className="public-cta"><p className="marketing-kicker">Private workspace</p><h2>Start with one private opportunity record.</h2><p>{AUTHENTICATION_MAINTENANCE_MESSAGE}</p><Link className="public-text-link light-link" href="/contact">Contact Land Opportunity Finder</Link></section></article><PublicFooter /></main>;
}
