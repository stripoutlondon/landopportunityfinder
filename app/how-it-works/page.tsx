import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";

export const metadata: Metadata = { title: "How Land Opportunity Finder works", description: "See how LOF turns early property signals into source-attributed, uncertainty-aware research records and controlled next steps.", alternates: { canonical: "/how-it-works" } };

const steps = [
  ["Discover", "Capture a possible property or land candidate without claiming it is available or suitable."],
  ["Structure", "Bring permitted source references, observations and dates into one consistent record."],
  ["Question", "Make conflicts, unknowns and evidence gaps visible instead of smoothing them away."],
  ["Investigate", "Choose a proportionate next check and hand over only the information the receiving professional needs."],
];

export default function HowItWorksPage() {
  return <main className="public-page"><PublicHeader /><article><div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How it works" }]} /></div><header className="index-hero"><p className="marketing-kicker">How it works</p><h1>A controlled route from property signal to professional investigation.</h1><p>LOF improves the beginning of a property review: what has been observed, which sources support it, what remains uncertain and what should happen next.</p></header><section className="public-section workflow-section"><ol className="numbered-steps large-steps">{steps.map(([title, body], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{body}</p></div></li>)}</ol></section><section className="public-section two-card-section"><div className="list-card"><p className="marketing-kicker">Public information</p><h2>Deliberately small.</h2><ul><li>Marketing and methodology pages</li><li>Clearly synthetic demonstrations</li><li>Owner-approved public profile fields only</li></ul></div><div className="list-card dark-card"><p className="marketing-kicker">Private information</p><h2>Workspace-bound.</h2><ul><li>Source evidence and investigations</li><li>Ownership or contact research</li><li>Notes, scores and tenant identifiers</li></ul></div></section><section className="public-section split-intro"><div><p className="marketing-kicker">What the product does not do</p><h2>It does not turn weak evidence into certainty.</h2></div><div><p className="public-lead">A record can be useful while remaining incomplete. LOF preserves that distinction.</p><p>It does not certify title, ownership, planning, availability, viability, value, creditworthiness, insurability or investment return. Professional and statutory processes remain essential.</p></div></section><section className="public-cta"><p className="marketing-kicker">Try the controlled workflow</p><h2>Start with one private evaluation record.</h2><p>Google registration creates an isolated workspace with a one-record allowance. It does not join an existing organisation or grant Atlas access.</p><Link className="public-button light" href="/auth/property-identity/start?returnTo=%2Fworkspace">Sign in with Google</Link></section></article><PublicFooter /></main>;
}
