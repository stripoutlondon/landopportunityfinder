import Link from "next/link";

export default function PublicHeader({ hasWorkspaceAccess = false }: { hasWorkspaceAccess?: boolean }) {
  return (
    <header className="marketing-header public-header">
      <Link className="marketing-wordmark" href="/" aria-label="Land Opportunity Finder home">
        <span className="marketing-mark" aria-hidden="true">LF</span>
        <span>Land Opportunity Finder</span>
      </Link>
      <nav className="marketing-nav public-nav" aria-label="Primary navigation">
        <Link href="/how-it-works">How it works</Link>
        <Link href="/product">Product</Link>
        <Link href="/audiences">Who it&apos;s for</Link>
        <Link href="/use-cases">Use cases</Link>
        <Link href="/methodology">Methodology</Link>
        <Link href="/research-sources">Sources</Link>
        {hasWorkspaceAccess ? (
          <Link className="marketing-nav-action" href="/workspace">Open workspace</Link>
        ) : (
          <Link className="marketing-nav-action" href="/auth/google?returnTo=%2Fworkspace">Sign in</Link>
        )}
      </nav>
    </header>
  );
}
