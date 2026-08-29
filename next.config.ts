import type { NextConfig } from "next";

const privateHeaders = [
  { key: "Cache-Control", value: "private, no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    const routes = [
      { source: "/workspace/:path*", headers: privateHeaders },
      { source: "/sources", headers: privateHeaders },
      { source: "/opportunities/:path*", headers: privateHeaders },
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
