import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import type { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import ServiceVisual from "@/components/ui/ServiceVisual";
import { business, bookingHref, SITE_URL } from "@/data/business";

export const metadata: Metadata = {
    title: "Services & Pricing | Websites, AI Automation, Audits",
    description:
        "Websites from R800/month, WhatsApp AI assistants, AI search visibility audits, design, consulting and support plans, with clear rand pricing from Ignis Intellect in the Western Cape.",
    alternates: { canonical: `${SITE_URL}/services` },
    openGraph: {
        title: "Services & Pricing | Ignis Intellect",
        description:
            "Websites, AI automation, design, audits, consulting and support, with clear rand pricing.",
        url: `${SITE_URL}/services`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ignis Intellect Services" }],
    },
};

export default function Services() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main" className="flex-grow">
                {/* Hero */}
                <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden px-4 pt-32 pb-16">
                    <BackgroundVideo
                        src="/videos/background-videos/Mesh.mp4"
                        poster="/videos/posters/Mesh"
                        autoPlay
                    />
                    <div className="absolute inset-0 bg-primary/80 z-[1]" />
                    <div className="relative z-10 max-w-4xl text-center">
                        <p className="text-accent-orange text-xs font-bold uppercase tracking-widest mb-6">Services &amp; Pricing</p>
                        <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight mb-6">
                            Web &amp; AI services with <span className="text-accent-orange">clear rand pricing</span>
                        </h1>
                        <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                            Every service has published starting prices and every project gets a fixed quote.
                            No retainer you didn&apos;t ask for, no surprises.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href={bookingHref}
                                className="w-full sm:w-auto px-8 py-4 orange-gradient text-white font-bold rounded-lg transition-all hover:scale-105 glow-orange text-center"
                            >
                                Book a Free Call
                            </Link>
                            <Link
                                href="/portfolio"
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-all text-center"
                            >
                                See Our Work
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Services breakdown */}
                <section className="py-24 px-6 md:px-10">
                    <div className="max-w-7xl mx-auto space-y-28">
                        {servicesData.map((service, index) => {
                            const reversed = index % 2 === 1;
                            const from = service.pricing.find((t) => t.featured) ?? service.pricing[0];

                            return (
                                <article key={service.slug} className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                                    <div className={reversed ? "md:order-2" : "md:order-1"}>
                                        <p className="flex items-center gap-3 text-accent-orange mb-4 text-sm font-bold tracking-[0.2em] uppercase">
                                            <span className="material-symbols-outlined text-3xl" aria-hidden="true">{service.icon}</span>
                                            {service.label}
                                        </p>
                                        <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-6">{service.title}</h2>
                                        <p className="text-slate-200 text-lg mb-8 leading-relaxed">{service.shortDescription}</p>

                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                            {service.features.map((feat) => (
                                                <li key={feat} className="flex items-center gap-2 text-white font-medium">
                                                    <span className="material-symbols-outlined text-accent-orange" aria-hidden="true">check_circle</span>
                                                    {feat}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex flex-wrap items-center gap-6">
                                            <Link
                                                href={`/services/${service.slug}`}
                                                className="inline-flex items-center gap-2 px-6 py-3 orange-gradient text-white font-bold rounded-lg transition-all hover:scale-105 glow-orange"
                                            >
                                                Details &amp; Pricing
                                                <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                                            </Link>
                                            <p className="text-slate-300 text-sm">
                                                From <span className="text-white font-bold">{from.price}{from.period ?? ""}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className={reversed ? "md:order-1" : "md:order-2"}>
                                        <ServiceVisual service={service} />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* Pricing teaser */}
                <section className="py-12 px-6 md:px-10 bg-primary/40 border-y border-white/5">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <p className="text-accent-orange text-lg font-bold">Transparent Pricing</p>
                            <h2 className="text-white text-2xl font-bold">
                                Websites from R800/month. Every project gets a fixed quote.
                            </h2>
                            <p className="text-slate-300 text-sm mt-2">{business.pricingNote}</p>
                        </div>
                        <Link
                            href="/contact"
                            className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-lg font-bold transition-all border border-white/20 whitespace-nowrap"
                        >
                            Get a Quote
                        </Link>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 px-6 md:px-10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent-orange/20 z-0" />
                    <div className="relative z-10 max-w-4xl mx-auto text-center">
                        <h2 className="text-white text-4xl md:text-5xl font-black mb-6">Not sure what you need?</h2>
                        <p className="text-slate-200 text-lg mb-10 max-w-2xl mx-auto">
                            Book a free 30-minute call. We&apos;ll look at your business and tell you honestly which
                            option, if any, is worth doing first.
                        </p>
                        <Link
                            href={bookingHref}
                            className="inline-block px-10 py-5 orange-gradient text-white font-black text-xl rounded-xl transition-all hover:scale-105 glow-orange shadow-2xl"
                        >
                            Book a Free Call
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
