import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { business, links, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-barlow",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

const title = "James Construction and Fencing | Fence Contractor in Jackson, MO";
const description = `Fence and gate installation and repair in Jackson, Missouri, serving ${business.serviceArea}. Free estimates. Call ${business.phone.display}.`;
const url = siteUrl();

export const metadata: Metadata = {
  ...(url ? { metadataBase: new URL(url), alternates: { canonical: "/" } } : {}),
  title: { default: title, template: `%s | ${business.name}` },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: business.name,
    title,
    description,
    ...(url ? { url: "/" } : {}),
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#14281f" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  ...(url ? { "@id": `${url}/#business`, url, image: `${url}/opengraph-image` } : {}),
  name: business.name,
  legalName: business.legalName,
  description,
  telephone: business.phone.e164,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: "US",
  },
  areaServed: ["Jackson, Missouri", "Southeast Missouri", "Southern Illinois"],
  hasMap: links.googleListing,
  sameAs: [business.facebookUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-white p-3 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <span id="top" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCtaBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
