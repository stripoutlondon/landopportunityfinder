import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/public-site/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/workspace", "/sources", "/opportunities", "/verification", "/onboarding", "/auth", "/api", "/_next/data"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
