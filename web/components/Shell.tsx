import Link from "next/link";
import { business, whatsappUrl } from "@/data/business";
import { guides, services } from "@/data/services";
import Header from "./Header";

export type ThemeName = "ash" | "white" | "ember" | "char" | "fieldio" | "propertyos" | "aeroglow";

const MORE = [
    ...services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })),
    { href: "/west-coast", label: "West Coast" },
    ...Object.values(guides),
];

/** `theme` must match the page's first section, because the header sits on top of it. */
export default function Shell({ theme, children, close = true }: { theme: ThemeName; children: React.ReactNode; close?: boolean }) {
    return (
        <div className="relative">
            <Header theme={theme} />
            <main id="main">{children}</main>
            <footer data-theme="ember" className="px-(--pad) pb-9">
                {close && (
                    <div className="py-(--gap)">
                        <h2 className="max-w-[10em] !text-(length:--t-2xl)">What&apos;s eating your time?</h2>
                        <p className="lede mt-7 mb-8">Tell us how the work gets done now. We&apos;ll tell you what we&apos;d build, and what it would cost.</p>
                        <div className="actions">
                            <Link className="btn" href="/contact">Start a project</Link>
                            <a className="link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                        </div>
                    </div>
                )}
                <nav aria-label="More pages" className="mb-(--s-3) flex flex-wrap gap-x-7">
                    {MORE.map((l) => <Link key={l.href} className="link" href={l.href}>{l.label}</Link>)}
                </nav>
                <div className="grid grid-cols-1 gap-x-8 gap-y-2 font-medium md:grid-cols-[1fr_auto_auto] md:items-end">
                    <p>
                        <strong className="block">{business.name}</strong>
                        {business.tagline}. {business.place}.
                    </p>
                    <p className="flex flex-col">
                        <a className="link !py-2.5" href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
                        <a className="link !py-2.5" href={`mailto:${business.email}`}>{business.email}</a>
                    </p>
                    <p className="flex flex-col">
                        <a className="link !py-2.5" href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                        <Link className="link !py-2.5" href="/privacy-policy">Privacy policy</Link>
                    </p>
                </div>
            </footer>
        </div>
    );
}
