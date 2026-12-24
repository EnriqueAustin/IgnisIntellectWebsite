import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";
import { guides, services } from "@/data/services";
import { projects } from "@/data/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", "/work", ...projects.map((p) => `/work/${p.slug}`), "/services", ...services.map((s) => `/services/${s.slug}`), "/pricing", "/west-coast", ...Object.values(guides).map((g) => g.href), "/about", "/contact", "/privacy-policy"];
    return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
