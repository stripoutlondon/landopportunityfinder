import type { SyntheticExample as SyntheticExampleData } from "@/lib/public-site/content";

export default function SyntheticExample({ example }: { example: SyntheticExampleData }) {
  return (
    <aside className="synthetic-example" aria-labelledby="synthetic-example-title">
      <div className="synthetic-label">Synthetic demonstration — not a live opportunity</div>
      <div className="synthetic-grid">
        <div>
          <p className="marketing-kicker">Illustrative record</p>
          <h2 id="synthetic-example-title">{example.name}</h2>
          <p>{example.situation}</p>
          <dl>
            <div><dt>General place</dt><dd>{example.place}</dd></div>
            <div><dt>Property type</dt><dd>{example.propertyType}</dd></div>
          </dl>
        </div>
        <div>
          <h3>Signals to investigate</h3>
          <ul>{example.signals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
        </div>
        <div>
          <h3>Evidence still missing</h3>
          <ul>{example.evidenceGaps.map((gap) => <li key={gap}>{gap}</li>)}</ul>
        </div>
      </div>
    </aside>
  );
}
