import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import SectionHeading from "@/components/ui/SectionHeading";
import Founder from "@/components/sections/Founder";
import Locations from "@/components/sections/Locations";
import { servicesData } from "@/data/servicesData";
import { bookingHref, SITE_URL } from "@/data/business";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | West Coast & Winelands Web and AI Studio",
    description:
        "Ignis Intellect is a small web and AI studio based in Vredenburg and Paarl, Western Cape. We build websites and practical AI automation for South African businesses.",
    alternates: { canonical: `${SITE_URL}/about` },
    openGraph: {
        title: "About Ignis Intellect",
        description:
            "A small web and AI studio in Vredenburg and Paarl building websites and practical AI for South African businesses.",
        url: `${SITE_URL}/about`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "About Ignis Intellect" }],
    },
};

const values = [
    {
        icon: "handshake",
        title: "Straight talk",
        description: "Fixed quotes, plain language, and an honest answer when something isn't worth your money.",
    },
    {
        icon: "target",
        title: "Results over hype",
        description: "We measure success in enquiries, bookings and hours saved, not in buzzwords.",
    },
    {
        icon: "trending_up",
        title: "Start small, grow",
        description: "Begin with what solves today's problem, then add more as it pays for itself.",
    },
    {
        icon: "verified_user",
        title: "Responsible AI",
        description: "Transparent, POPIA-aware AI that keeps your customers' data safe and a human in the loop.",
    },
];

const processSteps = [
    { icon: "call", title: "Free discovery call", description: "We learn how your business works, who your customers are and what's slowing you down." },
    { icon: "request_quote", title: "Fixed quote & plan", description: "You get a clear scope, timeline and price. No surprises later." },
    { icon: "draw", title: "Design", description: "We design around one goal per page: getting the enquiry or the booking." },
    { icon: "build", title: "Build & connect", description: "Fast, mobile-first build, connected to WhatsApp, bookings, email and the tools you already use." },
    { icon: "rocket_launch", title: "Launch & improve", description: "We launch, watch the results and keep improving, or hand over with full documentation." },
];

export default function About() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main" className="flex-grow">
                {/* Hero */}
                <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden px-4 pt-32">
                    <BackgroundVideo
                        src="/videos/background-videos/WordsEffects.mp4"
                        poster="/videos/posters/WordsEffects"
                        autoPlay
                    />
                    <div className="absolute inset-0 bg-primary/80 z-[1]" />
                    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-16">
                        <p className="text-accent-orange text-xs font-bold uppercase tracking-widest mb-6">About Us</p>
                        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            Practical web &amp; AI for <span className="text-accent-orange">South African</span> businesses.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Ignis Intellect started on the West Coast with a simple idea: local businesses deserve the same
                            fast websites and smart automation as big companies, at a price that makes sense here.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/portfolio"
                                className="w-full sm:w-auto px-8 py-4 orange-gradient text-white font-bold rounded-lg transition-all hover:scale-105 glow-orange flex items-center justify-center gap-2"
                            >
                                See Our Work
                                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                            </Link>
                            <Link
                                href={bookingHref}
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-all text-center"
                            >
                                Book a Free Call
                            </Link>
                        </div>
                    </div>
                </section>

                <Founder />

                {/* Values */}
                <section className="py-24 bg-background-dark">
                    <div className="max-w-7xl mx-auto px-6">
                        <SectionHeading eyebrow="How We Work" title="What you can expect from us" className="mb-16" />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value) => (
                                <div key={value.title} className="p-8 rounded-2xl bg-primary/20 border border-white/10 orange-glow transition-all group">
                                    <div className="w-12 h-12 rounded-lg bg-accent-orange/10 flex items-center justify-center text-accent-orange mb-6 group-hover:bg-accent-orange group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined" aria-hidden="true">{value.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* What we do (same list as everywhere else) */}
                <section className="py-24 bg-primary/10">
                    <div className="max-w-7xl mx-auto px-6">
                        <SectionHeading
                            eyebrow="What We Do"
                            title={<>Six services. <span className="text-accent-orange">One</span> goal: more customers.</>}
                            className="mb-16"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {servicesData.map((service) => (
                                <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    className="group p-8 rounded-2xl bg-background-dark/80 border border-white/10 hover:border-accent-orange/40 transition-all"
                                >
                                    <span className="material-symbols-outlined text-accent-orange text-[32px] mb-4 block" aria-hidden="true">{service.icon}</span>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-orange transition-colors">{service.title}</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">{service.features.join(" · ")}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section className="py-24 bg-background-dark relative overflow-hidden">
                    <div className="max-w-4xl mx-auto px-6 relative z-10">
                        <SectionHeading eyebrow="Our Process" title="From first call to launch" align="center" className="mb-16" />
                        <div className="relative">
                        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent-orange/40 via-accent-orange/20 to-transparent" aria-hidden="true" />
                        <ol className="space-y-8">
                            {processSteps.map((step, index) => (
                                <li key={step.title} className="group relative flex items-start gap-8">
                                    <div className="relative flex-shrink-0 z-10 w-16 h-16 rounded-2xl bg-primary/60 border border-white/10 group-hover:border-accent-orange/40 flex items-center justify-center text-accent-orange transition-all">
                                        <span className="material-symbols-outlined text-[28px]" aria-hidden="true">{step.icon}</span>
                                    </div>
                                    <div className="flex-1 pt-2">
                                        <p className="text-accent-orange font-mono text-xs font-bold tracking-widest mb-2">
                                            STEP {String(index + 1).padStart(2, "0")}
                                        </p>
                                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-slate-300 leading-relaxed">{step.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        </div>
                    </div>
                </section>

                <Locations />

                {/* CTA */}
                <section className="py-24 fiery-gradient text-center">
                    <div className="max-w-3xl mx-auto px-6">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Ready to get more from your website?</h2>
                        <Link
                            href={bookingHref}
                            className="inline-block bg-white text-primary hover:bg-slate-200 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-2xl"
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
