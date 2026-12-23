import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";
import { projects } from "@/data/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", "/work", ...projects.map((p) => `/work/${p.slug}`), "/services", "/pricing", "/about", "/contact", "/privacy-policy"];
    return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
