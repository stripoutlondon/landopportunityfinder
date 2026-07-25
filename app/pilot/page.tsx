import Link from "next/link";

import PilotRequestForm from "@/components/PilotRequestForm";

export const metadata = {
  title: "Founding pilot | Land Opportunity Finder",
  description: "Apply for a guided Land Opportunity Finder acquisition-intelligence pilot.",
};

const deliverables = [
  "A guided workspace for Hertsmere acquisition intelligence",
  "Evidence-led opportunity ranking and acquisition-route screening",
  "A ranked shortlist and investment committee reports",
  "One onboarding session and a weekly review with the founding team",
  "Direct influence over the next territories and workflow features",
];

const fit = [
  "Developers, land buyers, acquisition agents and planning advisers",
  "Teams actively assessing land or property opportunities",
  "A willingness to review live opportunities and share outcome feedback",
  "A current focus in or near Hertsmere, with adjacent territories considered next",
];

export default function PilotPage() {
  return <main className="pilot-shell">
    <nav className="pilot-nav">
      <Link className="brand" href="/">Land Opportunity Finder</Link>
      <Link className="text-link" href="/">View the intelligence workspace →</Link>
    </nav>

    <section className="pilot-hero">
      <div>
        <span className="eyebrow">Five founding teams only</span>
        <h1>Find the sites worth investigating before your competitors do.</h1>
        <p className="lead">A guided 30-day acquisition-intelligence pilot for property professionals who want evidence behind every lead—not another unqualified list of addresses.</p>
        <div className="pilot-price">
          <strong>£750 <small>+ VAT</small></strong>
          <span>for the 30-day founding pilot</span>
        </div>
        <a className="primary-button" href="#apply">Apply for a pilot</a>
        <p className="pilot-qualifier">The first call is a no-cost qualification session. Payment is only requested after scope and fit are agreed.</p>
      </div>
      <aside className="pilot-proof">
        <span className="eyebrow">What Atlas already does</span>
        <h2>Detect → screen → verify → progress</h2>
        <div className="proof-steps">
          <article><strong>01</strong><div><b>Detect</b><span>Planning, brownfield, ownership and corporate signals.</span></div></article>
          <article><strong>02</strong><div><b>Screen</b><span>Capacity, constraints, deliverability and evidence gaps.</span></div></article>
          <article><strong>03</strong><div><b>Verify</b><span>Source provenance, title checks and controlled acquisition routes.</span></div></article>
          <article><strong>04</strong><div><b>Progress</b><span>Prioritised case files and committee-ready reports.</span></div></article>
        </div>
      </aside>
    </section>

    <section className="pilot-section split-section">
      <div>
        <span className="eyebrow">Included</span>
        <h2>A real working pilot, not an early-access waiting list.</h2>
        <ul className="check-list">{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div>
        <span className="eyebrow">Best fit</span>
        <h2>Designed around active acquisition work.</h2>
        <ul className="check-list">{fit.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="pilot-section outcome-section">
      <div>
        <span className="eyebrow">Success is measurable</span>
        <h2>At the end of 30 days, we review four outcomes.</h2>
      </div>
      <div className="outcome-grid">
        <article><strong>Useful opportunities</strong><span>How many sites merited genuine investigation?</span></article>
        <article><strong>Research time saved</strong><span>Which manual searches or checks became faster?</span></article>
        <article><strong>Evidence quality</strong><span>Could the team see why each lead was surfaced?</span></article>
        <article><strong>Pipeline movement</strong><span>Which sites progressed to contact, visit, appraisal or offer?</span></article>
      </div>
    </section>

    <section className="pilot-section application-section" id="apply">
      <div className="application-copy">
        <span className="eyebrow">Founding pilot application</span>
        <h2>Tell us what your acquisition team needs to find.</h2>
        <p>We review every application against territory coverage, active acquisition demand and the outcomes the pilot can realistically prove.</p>
        <p className="tiny">Land Opportunity Finder provides acquisition intelligence and evidence-led research support. It does not provide legal, planning, valuation or investment advice.</p>
      </div>
      <div className="application-card"><PilotRequestForm /></div>
    </section>
  </main>;
}
