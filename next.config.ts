import type { NextConfig } from "next";

const privateHeaders = [
  { key: "Cache-Control", value: "private, no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.landopportunityfinder.com" }],
        destination: "https://landopportunityfinder.com/:path*",
        permanent: true,
      },
      { source: "/audiences/developers", destination: "/audiences/property-developers", permanent: true },
      { source: "/audiences/investors-funders", destination: "/audiences/property-investors-acquisition-teams", permanent: true },
      { source: "/audiences/property-professionals", destination: "/audiences/land-development-agents", permanent: true },
      { source: "/audiences/advisors-consultants", destination: "/audiences/commercial-property-advisers", permanent: true },
      { source: "/audiences/councils-public-sector", destination: "/audiences/local-authorities-regeneration", permanent: true },
      { source: "/audiences/landowners", destination: "/audiences/landowners-underused-property", permanent: true },
      { source: "/audiences/lenders-insurers", destination: "/audiences/asset-managers-portfolio-owners", permanent: true },
      { source: "/audiences/utilities-infrastructure", destination: "/audiences/multi-site-occupiers", permanent: true },
      { source: "/audiences/housing-providers", destination: "/audiences/local-authorities-regeneration", permanent: true },
      { source: "/use-cases/publish-controlled-profile", destination: "/use-cases/share-limited-opportunity-profile", permanent: true },
      { source: "/use-cases/prioritise-due-diligence", destination: "/use-cases/compare-shortlist-possible-sites", permanent: true },
    ];
  },
  async headers() {
    const routes = [
      { source: "/workspace/:path*", headers: privateHeaders },
      { source: "/sources", headers: privateHeaders },
      { source: "/opportunities/:path*", headers: privateHeaders },
      { source: "/onboarding/:path*", headers: privateHeaders },
      { source: "/verification", headers: privateHeaders },
      { source: "/auth/:path*", headers: privateHeaders },
      { source: "/api/:path*", headers: privateHeaders },
    ];
    if (process.env.VERCEL_ENV !== "production") {
      routes.unshift({
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" }],
      });
    }
    return routes;
  },
};

export default nextConfig;
