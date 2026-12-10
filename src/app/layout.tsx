import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/sora";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Outsourced BDC for car dealerships | Proxy BDC",
    template: "%s | Proxy BDC",
  },
  description: site.description,
  keywords: ["outsourced BDC", "virtual BDC for dealerships", "automotive BDC services", "BDC outsourcing"],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Outsourced BDC for car dealerships | Proxy BDC",
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B1B1B",
};

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": site.url + "/#organization",
      name: site.name,
      url: site.url,
      logo: site.url + "/icon.svg",
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      ...(site.linkedin ? { sameAs: [site.linkedin] } : {}),
    },
    {
      "@type": "ProfessionalService",
      "@id": site.url + "/#localbusiness",
      name: site.name,
      url: site.url,
      image: site.url + "/opengraph-image",
      description: site.description,
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      ...(site.address ? { address: { "@type": "PostalAddress", streetAddress: site.address } } : {}),
      parentOrganization: { "@id": site.url + "/#organization" },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        {site.gaId && <Analytics gaId={site.gaId} />}
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
