import Link from "next/link";

import { createPersonalOpportunityAction, publishPersonalOpportunityAction, withdrawPersonalOpportunityAction } from "@/app/workspace/actions";
import type { SelfServiceOpportunity } from "@/lib/self-service/opportunities";

export default function SelfServiceWorkspace({ record, error, notice }: {
  record: SelfServiceOpportunity | null; error?: string; notice?: string;
}) {
  return (
    <main className="shell self-service-shell">
      <div className="topbar">
        <div><Link className="tiny" href="/">← Public homepage</Link><div className="brand">Your opportunity portfolio</div></div>
        <form action="/auth/property-identity/logout" method="post"><button className="button-link workspace-signout" type="submit">Sign out</button></form>
      </div>
      <section className="panel self-service-intro">
        <p className="marketing-kicker">Private by default</p>
        <h1>One focused record, isolated to your workspace.</h1>
        <p>Your evaluation workspace is separate from existing Land Opportunity Finder and Atlas portfolios.</p>
      </section>
      {error ? <div className="panel form-message error" role="alert">{error}</div> : null}
      {notice ? <div className="panel form-message notice" role="status">{notice}</div> : null}
      {!record ? (
        <section className="panel">
          <h2>Create your private opportunity record</h2>
          <p>Nothing is made public automatically. This evaluation permits one lifetime record.</p>
          <form action={createPersonalOpportunityAction} className="self-service-form">
            <label>Record name<input name="name" required maxLength={200} /></label>
            <label>Property type<select name="propertyType" defaultValue="commercial"><option value="commercial">Commercial</option><option value="mixed_use">Mixed use</option><option value="land">Land</option><option value="other">Other</option></select></label>
            <label className="field-wide">Full address<input name="address" required maxLength={300} /></label>
            <label>Town or locality<input name="locality" maxLength={120} /></label>
            <label>Postcode<input name="postcode" maxLength={16} /></label>
            <label className="field-wide">Private investigation notes<textarea name="privateNotes" maxLength={1200} rows={5} /></label>
            <button className="marketing-primary-button field-wide" type="submit">Create private record</button>
          </form>
        </section>
      ) : (
        <>
          <section className="panel">
            <div className="topbar"><div><span className="badge">{record.publicationStatus}</span><h2>{record.name}</h2></div><span className="tiny">One-record allowance used</span></div>
            <dl className="self-service-details"><div><dt>Private address</dt><dd>{record.address}</dd></div><div><dt>Location</dt><dd>{[record.locality, record.postcode].filter(Boolean).join(" · ") || "Not supplied"}</dd></div><div><dt>Private notes</dt><dd>{record.privateNotes || "No notes yet"}</dd></div></dl>
            <p className="constraint-warning">A second record is blocked transactionally. <Link href="/contact">Contact us to request an upgrade</Link>; no payment is collected in this Preview.</p>
          </section>
          <section className="panel">
            <h2>Controlled public profile</h2>
            <p>Publishing reveals the record name and only the optional fields you select. Exact address, postcode, workspace identity and other private fields remain hidden.</p>
            <form action={publishPersonalOpportunityAction} className="stacked-form">
              <input type="hidden" name="opportunityId" value={record.id} />
              <label><input type="checkbox" name="includeSummary" value="yes" /> Include private notes as the public summary</label>
              <label><input type="checkbox" name="includeLocality" value="yes" /> Include town or locality</label>
              <label><input type="checkbox" name="includePropertyType" value="yes" /> Include property type</label>
              <button className="marketing-primary-button" type="submit">Approve and publish selected projection</button>
            </form>
            {record.publicationStatus === "published" ? (
              <div className="self-service-published"><Link href={`/profiles/${record.publicSlug}`}>View public profile</Link><form action={withdrawPersonalOpportunityAction}><input type="hidden" name="opportunityId" value={record.id} /><button className="button-link" type="submit">Withdraw public access</button></form></div>
            ) : null}
          </section>
        </>
      )}
      <p className="tiny">Account export and deletion are currently supervised support processes. <Link href="/contact">Contact support</Link>.</p>
    </main>
  );
}
