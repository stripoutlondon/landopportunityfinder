import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.landopportunityfinder.com";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/sources`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
