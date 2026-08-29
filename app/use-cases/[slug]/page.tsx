import type { Metadata } from "next";
import { notFound } from "next/navigation";

import UseCasePage from "@/components/public-site/UseCasePage";
import { findUseCase, SITE_URL, useCases } from "@/lib/public-site/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return useCases.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  if (!useCase) return { title: "Use case not found", robots: { index: false, follow: false } };
  return { title: useCase.title, description: useCase.summary, alternates: { canonical: `/use-cases/${useCase.slug}` }, openGraph: { title: useCase.title, description: useCase.summary, url: `/use-cases/${useCase.slug}`, images: [{ url: useCase.image, alt: useCase.imageAlt }] } };
}

export default async function UseCaseRoute({ params }: Props) {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  if (!useCase) notFound();
  const data = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Use cases", item: `${SITE_URL}/use-cases` },
    { "@type": "ListItem", position: 3, name: useCase.title, item: `${SITE_URL}/use-cases/${useCase.slug}` },
  ] };
  return <><UseCasePage useCase={useCase} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /></>;
}
