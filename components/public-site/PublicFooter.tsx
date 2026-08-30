import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="marketing-footer public-footer">
      <div className="footer-brand">
        <strong>Land Opportunity Finder</strong>
        <span>Property and land opportunity research.</span>
        <Link href="/verified-infrastructure">A Verified Infrastructure product</Link>
      </div>
      <nav aria-label="Product">
        <strong>Product</strong>
        <Link href="/product">Opportunities</Link>
        <Link href="/how-it-works">How it works</Link>
        <Link href="/methodology">Methodology</Link>
        <Link href="/research-sources">Sources</Link>
        <Link href="/faq">FAQ</Link>
      </nav>
      <nav aria-label="Who it is for">
        <strong>Who it&apos;s for</strong>
        <Link href="/audiences/property-developers">Developers</Link>
        <Link href="/audiences/property-investors-acquisition-teams">Investors</Link>
        <Link href="/audiences/land-development-agents">Agents</Link>
        <Link href="/audiences">All audiences</Link>
      </nav>
      <nav aria-label="Company and legal">
        <strong>Company &amp; legal</strong>
        <Link href="/verified-infrastructure">Verified Infrastructure</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
      <small>© 2026 Land Opportunity Finder. Early research should be checked through the appropriate property, legal, planning and technical processes.</small>
    </footer>
  );
}
