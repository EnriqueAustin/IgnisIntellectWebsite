import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import { bookingHref, SITE_URL } from "@/data/business";

export const metadata: Metadata = {
    title: "Portfolio | Websites & AI Projects",
    description:
        "Client websites, our own AI products, and concept builds by Ignis Intellect, a web and AI studio based in Vredenburg and Paarl, Western Cape.",
    alternates: { canonical: `${SITE_URL}/portfolio` },
    openGraph: {
        title: "Portfolio | Ignis Intellect",
        description: "Client websites, our own AI products and concept builds for hospitality, trades and travel.",
        url: `${SITE_URL}/portfolio`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ignis Intellect Portfolio" }],
    },
};

export default function Portfolio() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main" className="flex-grow">
                {/* Hero */}
                <section className="relative flex min-h-[45vh] flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-16 text-center">
                    <BackgroundVideo
                        src="/videos/background-videos/SmokeRed.mp4"
                        poster="/videos/posters/SmokeRed"
                        autoPlay
                    />
                    <div className="absolute inset-0 bg-background-dark/80 z-[1]" />
                    <div className="max-w-3xl space-y-6 relative z-10">
                        <p className="text-accent-orange text-xs font-bold uppercase tracking-widest">Portfolio</p>
                        <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">Our work</h1>
                        <p className="mx-auto max-w-2xl text-lg text-slate-200 md:text-xl">
                            Real client sites, products we&apos;ve built for ourselves, and concept builds that show
                            what we can do for businesses like yours. Each one is labelled so you know which is which.
                        </p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-6 py-12">
                    <PortfolioGrid />
                </section>

                {/* CTA */}
                <section className="mx-auto max-w-7xl px-6 py-24">
                    <div className="orange-gradient relative overflow-hidden rounded-2xl px-8 py-16 text-center shadow-2xl shadow-accent-orange/20 md:px-16">
                        <div className="absolute inset-0 bg-background-dark/20" />
                        <div className="relative z-10 space-y-8">
                            <h2 className="text-3xl font-black text-white md:text-5xl">Want yours to be next?</h2>
                            <p className="mx-auto max-w-xl text-lg text-white">
                                Tell us about your business and we&apos;ll show you what a site or AI assistant could do for it.
                            </p>
                            <Link
                                href={bookingHref}
                                className="mx-auto inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-10 text-base font-bold text-primary transition-all hover:bg-slate-100"
                            >
                                Book a Free Call
                                <span className="material-symbols-outlined text-primary" aria-hidden="true">event</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
