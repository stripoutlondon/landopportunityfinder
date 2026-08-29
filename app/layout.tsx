import "./globals.css";
import "./sprint3.css";
import "leaflet/dist/leaflet.css";

import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.landopportunityfinder.com"),
  title: {
    default: "Land Opportunity Finder",
    template: "%s | Land Opportunity Finder",
  },
  description:
    "Evidence-led property and land opportunity review for authorised professionals.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16241c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
