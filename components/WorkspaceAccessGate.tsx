import GoogleSignInButton from "@/components/GoogleSignInButton";
import Link from "next/link";

type AccessGateProps = {
  reason: "missing" | "invalid" | "forbidden" | "rate_limited" | "not_configured" | "maintenance";
  returnTo: string;
};

export default function WorkspaceAccessGate({ reason, returnTo }: AccessGateProps) {
  const denied = reason === "forbidden";
  const maintenance = reason === "maintenance";
  const unavailable = maintenance || reason === "not_configured" || reason === "rate_limited";

  return (
    <main className="access-page">
      <section className="access-card" aria-labelledby="access-title">
        <Link className="marketing-wordmark" href="/">
          <span className="marketing-mark" aria-hidden="true">LF</span>
          <span>Land Opportunity Finder</span>
        </Link>
        <p className="marketing-kicker">Authorised workspace</p>
        <h1 id="access-title">
          {denied ? "This account does not have access." : unavailable ? "Workspace access is temporarily unavailable." : "Sign in to open the workspace."}
        </h1>
        <p>
          {denied
            ? "Your identity is recognised, but it is not entitled to this Land Opportunity Finder workspace. Contact your workspace administrator if you believe this is an error."
            : unavailable
              ? maintenance
                ? "Private workspace access is temporarily unavailable while authentication maintenance is completed."
                : "No opportunity information has been loaded. Please try again later or contact your workspace administrator."
              : "Opportunity records and evidence are kept behind the authorised professional workspace."}
        </p>
        {!maintenance && !denied && !unavailable && <GoogleSignInButton returnTo={returnTo} />}
        <Link className="marketing-text-link" href="/">Return to homepage</Link>
      </section>
    </main>
  );
}
