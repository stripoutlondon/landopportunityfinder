import "./globals.css";
import "./sprint3.css";
import "leaflet/dist/leaflet.css";

import type { Metadata, Viewport } from "next";
import { CATEGORY_DESCRIPTION, SITE_URL } from "@/lib/public-site/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Land Opportunity Finder",
    template: "%s | Land Opportunity Finder",
  },
  description: CATEGORY_DESCRIPTION,
  applicationName: "Land Opportunity Finder",
  category: "Property research",
  openGraph: {
    type: "website",
    siteName: "Land Opportunity Finder",
    title: "Land Opportunity Finder",
    description: CATEGORY_DESCRIPTION,
    images: [{ url: "/images/lof-commercial-property-hero.webp", width: 1728, height: 948, alt: "Illustrative contemporary UK commercial property" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Land Opportunity Finder",
    description: CATEGORY_DESCRIPTION,
    images: ["/images/lof-commercial-property-hero.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16241c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
