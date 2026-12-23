import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { business, SITE_URL } from "@/data/business";
import { prices } from "@/data/pricing";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });

const title = "Ignis Intellect | Software development and design studio, Cape Town and West Coast";
const description =
    "A software development and design studio in the Western Cape. We design and build custom systems, apps and websites for businesses in South Africa and abroad.";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: "%s | Ignis Intellect" },
    description,
    authors: [{ name: business.name, url: SITE_URL }],
    openGraph: {
        type: "website",
        locale: "en_ZA",
        siteName: business.name,
        images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ignis Intellect: we turn paperwork into software." }],
    },
    twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ff5a1f" };

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ProfessionalService",
            "@id": `${SITE_URL}/#organization`,
            name: business.name,
            legalName: business.legalName,
            description,
            url: SITE_URL,
            logo: `${SITE_URL}/icon.png`,
            image: `${SITE_URL}/og.jpg`,
            sameAs: [business.instagram],
            email: business.email,
            telephone: business.phoneE164,
            founder: { "@type": "Person", name: "Enrique Austin" },
            priceRange: `From R${prices[0].from}`,
            currenciesAccepted: "ZAR",
            address: { "@type": "PostalAddress", addressRegion: "Western Cape", addressCountry: "ZA" },
            areaServed: ["West Coast", "Cape Town", "South Africa", "Worldwide"],
            openingHours: "Mo-Fr 08:30-17:30",
        },
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: business.name, publisher: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en-ZA" },
    ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en-ZA" className={mona.variable}>
            <body>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:font-bold">Skip to content</a>
                {children}
            </body>
        </html>
    );
}
