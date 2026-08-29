const records = [
  { name: "Riverside Works", place: "West Midlands", confidence: "Medium", status: "Shortlist" },
  { name: "Canal Yard", place: "East Midlands", confidence: "Early", status: "Review" },
  { name: "Station Road Depot", place: "South East", confidence: "Medium", status: "Review" },
];

export default function ProductPreview() {
  return (
    <div className="product-preview" aria-label="Illustrative Land Opportunity Finder workspace">
      <div className="product-preview-bar">
        <strong>Opportunities</strong>
        <span>Private workspace · synthetic data</span>
        <button type="button" aria-label="Add opportunity demonstration">+ Add opportunity</button>
      </div>
      <div className="product-preview-layout">
        <aside>
          <label htmlFor="preview-search">Search opportunities</label>
          <input id="preview-search" value="commercial" readOnly />
          <div className="preview-filter"><span>Location</span><strong>All areas</strong></div>
          <div className="preview-filter"><span>Review state</span><strong>Needs investigation</strong></div>
        </aside>
        <section className="preview-records" aria-label="Synthetic opportunity records">
          <header><span>3 possible sites</span><button type="button">Compare selected</button></header>
          {records.map((record, index) => (
            <article className={index === 0 ? "is-selected" : ""} key={record.name}>
              <input aria-label={`Select ${record.name}`} type="checkbox" defaultChecked={index < 2} />
              <div><strong>{record.name}</strong><span>{record.place} · commercial</span></div>
              <small>{record.confidence} confidence</small><em>{record.status}</em>
            </article>
          ))}
        </section>
        <section className="preview-evidence" aria-label="Synthetic evidence panel">
          <p className="marketing-kicker">Selected record</p>
          <h3>Riverside Works</h3>
          <div className="preview-score"><strong>3</strong><span>useful signals</span></div>
          <dl>
            <div><dt>Planning reference</dt><dd>Reviewed 18 Aug 2026</dd></div>
            <div><dt>Site observation</dt><dd>Recorded 21 Aug 2026</dd></div>
            <div><dt>Local context</dt><dd>Reviewed 22 Aug 2026</dd></div>
          </dl>
          <div className="preview-gap"><strong>Missing information</strong><span>Ownership, occupation and feasibility remain unconfirmed.</span></div>
          <button type="button">Prepare next-step handover</button>
        </section>
      </div>
    </div>
  );
}
