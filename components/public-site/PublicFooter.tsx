import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="marketing-footer public-footer">
      <div>
        <strong>Land Opportunity Finder</strong>
        <Link href="/verified-infrastructure">A Verified Infrastructure product</Link>
      </div>
      <nav aria-label="Explore">
        <Link href="/audiences">Audiences</Link>
        <Link href="/use-cases">Use cases</Link>
        <Link href="/methodology">Methodology</Link>
        <Link href="/relationship-with-atlas">LOF and Atlas</Link>
      </nav>
      <nav aria-label="Legal and contact">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <small>© 2026 Land Opportunity Finder. Evidence supports investigation; it does not certify ownership, planning, availability, value or returns.</small>
    </footer>
  );
}
