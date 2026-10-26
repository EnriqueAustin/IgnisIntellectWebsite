import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import siteData from "@/data/site.json";
import { business, SITE_URL, sameAs } from "@/data/business";
import { servicesData } from "@/data/servicesData";
import { MATERIAL_SYMBOLS_URL } from "@/data/icons";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  weight: ["600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteData.site_metadata.title,
    template: "%s | Ignis Intellect",
  },
  description: siteData.site_metadata.description,
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_URL,
    siteName: business.name,
    title: siteData.site_metadata.title,
    description: siteData.site_metadata.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ignis Intellect: websites & AI automation, West Coast & Cape Winelands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.site_metadata.title,
    description: siteData.site_metadata.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: business.name,
      legalName: business.legalName,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs,
      email: business.email,
      telephone: business.phoneE164,
      ...(business.registrationNumber ? { identifier: business.registrationNumber } : {}),
      ...(business.vatNumber ? { vatID: business.vatNumber } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: business.name,
      description: siteData.site_metadata.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-ZA",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#localbusiness`,
      name: business.name,
      image: `${SITE_URL}/og-image.jpg`,
      url: SITE_URL,
      email: business.email,
      telephone: business.phoneE164,
      priceRange: "R1,499 – R39,999",
      currenciesAccepted: "ZAR",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: business.locations[0].name,
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
      location: business.locations.map((loc) => ({
        "@type": "Place",
        name: `${business.name} — ${loc.name}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: loc.name,
          addressRegion: "Western Cape",
          addressCountry: "ZA",
        },
        geo: { "@type": "GeoCoordinates", latitude: loc.lat, longitude: loc.lng },
      })),
      areaServed: [
        { "@type": "City", name: "Vredenburg" },
        { "@type": "City", name: "Saldanha" },
        { "@type": "City", name: "Langebaan" },
        { "@type": "City", name: "Paarl" },
        { "@type": "City", name: "Stellenbosch" },
        { "@type": "City", name: "Cape Town" },
        { "@type": "AdministrativeArea", name: "West Coast" },
        { "@type": "AdministrativeArea", name: "Cape Winelands" },
        { "@type": "AdministrativeArea", name: "Western Cape" },
        { "@type": "Country", name: "South Africa" },
      ],
      serviceType: servicesData.map((s) => s.title),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-ZA" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={MATERIAL_SYMBOLS_URL} rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(
        inter.variable,
        poppins.variable,
        "min-h-screen bg-background-dark font-display text-slate-100 antialiased"
      )}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent-orange focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        {children}
        <StickyMobileCTA />
      </body>
    </html>
  );
}
