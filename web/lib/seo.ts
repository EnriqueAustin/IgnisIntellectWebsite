import type { Metadata } from "next";
import { business, SITE_URL } from "@/data/business";

export const ORG = { "@id": `${SITE_URL}/#organization` };

type Page = { title: string; description: string; path: string; image?: { url: string; alt: string }; fullTitle?: boolean; published?: string };

/** A page's own openGraph replaces the layout's whole object, so every page builds it here. */
export function pageMeta({ title, description, path, image, fullTitle, published }: Page): Metadata {
    return {
        title: fullTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
            title,
            description,
            url: path,
            locale: "en_ZA",
            siteName: business.name,
            images: [{ width: 1200, height: 630, ...(image ?? { url: "/og.jpg", alt: "Ignis Intellect: we turn paperwork into software." }) }],
        },
    };
}

/** Trail below the home page, in order. */
export const crumbs = (...trail: { name: string; path: string }[]) => ({
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: SITE_URL + t.path })),
});
