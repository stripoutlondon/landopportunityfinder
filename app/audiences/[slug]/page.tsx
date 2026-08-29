import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AudiencePage from "@/components/public-site/AudiencePage";
import { audiences, findAudience, SITE_URL } from "@/lib/public-site/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return audiences.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const audience = findAudience(slug);
  if (!audience) return { title: "Audience not found", robots: { index: false, follow: false } };
  return {
    title: `Land Opportunity Finder for ${audience.name}`,
    description: audience.summary,
    alternates: { canonical: `/audiences/${audience.slug}` },
    openGraph: { title: `Land Opportunity Finder for ${audience.name}`, description: audience.summary, url: `/audiences/${audience.slug}`, images: [{ url: audience.image, alt: audience.imageAlt }] },
  };
}

export default async function AudienceRoute({ params }: Props) {
  const { slug } = await params;
  const audience = findAudience(slug);
  if (!audience) notFound();
  const data = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Audiences", item: `${SITE_URL}/audiences` },
    { "@type": "ListItem", position: 3, name: audience.name, item: `${SITE_URL}/audiences/${audience.slug}` },
  ] };
  return <><AudiencePage audience={audience} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /></>;
}
