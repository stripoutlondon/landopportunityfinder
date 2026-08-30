import type { MetadataRoute } from "next";
import { audiences, SITE_URL, useCases } from "@/lib/public-site/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const routes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/what-is-land-opportunity-finder`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/how-it-works`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/product`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/audiences`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/use-cases`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/methodology`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/research-sources`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${base}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/crawler-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/profiles/riverside-works-demonstration`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/verified-infrastructure`, changeFrequency: "yearly", priority: 0.2 },
  ];
  return [
    ...routes,
    ...audiences.map(({ slug }) => ({ url: `${base}/audiences/${slug}`, changeFrequency: "monthly" as const, priority: 0.65 })),
    ...useCases.map(({ slug }) => ({ url: `${base}/use-cases/${slug}`, changeFrequency: "monthly" as const, priority: 0.65 })),
  ];
}
