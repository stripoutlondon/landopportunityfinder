import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/workspace", "/sources", "/opportunities/", "/verification", "/auth/", "/api/", "/_next/data/"],
    },
    sitemap: "https://www.landopportunityfinder.com/sitemap.xml",
  };
}
