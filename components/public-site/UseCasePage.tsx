import Image from "next/image";
import Link from "next/link";

import Breadcrumbs from "@/components/public-site/Breadcrumbs";
import PublicFooter from "@/components/public-site/PublicFooter";
import PublicHeader from "@/components/public-site/PublicHeader";
import SyntheticExample from "@/components/public-site/SyntheticExample";
import { audiences, type UseCase } from "@/lib/public-site/content";

export default function UseCasePage({ useCase }: { useCase: UseCase }) {
  const relevantAudiences = useCase.audienceSlugs.map((slug) => audiences.find((audience) => audience.slug === slug)).filter(Boolean);
  return (
    <main className="public-page">
      <PublicHeader />
      <article>
        <div className="public-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Use cases", href: "/use-cases" }, { label: useCase.title }]} /></div>
        <header className="detail-hero use-case-hero">
          <div className="detail-hero-copy"><p className="marketing-kicker">Use case</p><h1>{useCase.title}</h1><p>{useCase.summary}</p><p className="detail-question">{useCase.question}</p></div>
          <figure className="detail-hero-media"><Image src={useCase.image} alt={useCase.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 50vw" /><figcaption>Original illustrative image. No live opportunity is shown.</figcaption></figure>
        </header>
        <section className="public-section workflow-section"><p className="marketing-kicker">How the workflow works</p><h2>Turn the first signal into a useful next investigation.</h2><ol className="numbered-steps">{useCase.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol></section>
        <section className="public-section two-card-section"><ListCard title="Useful outputs" items={useCase.outputs} /><ListCard title="Boundaries that remain" items={useCase.boundaries} /></section>
        <div className="public-shell"><SyntheticExample example={useCase.example} /></div>
        <section className="public-section"><p className="marketing-kicker">Relevant audiences</p><h2>Useful across the teams involved in property research.</h2><div className="inline-link-grid">{relevantAudiences.map((audience) => audience ? <Link key={audience.slug} href={`/audiences/${audience.slug}`}>{audience.name}<span>→</span></Link> : null)}</div></section>
        <section className="limitation-panel"><p className="marketing-kicker">Decision boundary</p><h2>The record supports investigation, not a final decision.</h2><p>LOF does not certify ownership, title, planning status, availability, viability, value, insurance suitability, lending suitability or investment returns. Source records may be incomplete, delayed, conflicting or wrong.</p></section>
      </article>
      <PublicFooter />
    </main>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return <div className="list-card"><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>;
}
