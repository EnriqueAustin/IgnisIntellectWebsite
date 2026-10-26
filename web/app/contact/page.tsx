import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LocationMapWrapper from "@/components/ui/LocationMapWrapper";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import ContactForm from "@/components/ui/ContactForm";
import { business, bookingHref, whatsappUrl, SITE_URL } from "@/data/business";

export const metadata: Metadata = {
    title: "Contact Us | Book a Free Call",
    description:
        "Contact Ignis Intellect in Vredenburg (West Coast) or Paarl (Cape Winelands). Call, WhatsApp or email us, or book a free 30-minute call about your website or AI automation.",
    alternates: { canonical: `${SITE_URL}/contact` },
    openGraph: {
        title: "Contact Ignis Intellect",
        description: "Call, WhatsApp, email or book a free call. Based in Vredenburg and Paarl, Western Cape.",
        url: `${SITE_URL}/contact`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Contact Ignis Intellect" }],
    },
};

const contactMethods = [
    {
        icon: "chat",
        title: "WhatsApp",
        value: business.phoneDisplay,
        href: whatsappUrl(),
        external: true,
        note: "Fastest way to reach us",
    },
    {
        icon: "call",
        title: "Call",
        value: business.phoneDisplay,
        href: `tel:${business.phoneE164}`,
        note: business.hours,
    },
    {
        icon: "mail",
        title: "Email",
        value: business.email,
        href: `mailto:${business.email}`,
        note: "We reply within one working day",
    },
];

export default function Contact() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main" className="flex-grow">
                {/* Hero */}
                <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden px-4 pt-32">
                    <BackgroundVideo
                        src="/videos/background-videos/StructureNeon.mp4"
                        poster="/videos/posters/StructureNeon"
                        autoPlay
                    />
                    <div className="absolute inset-0 bg-primary/80 z-[1]" />
                    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-16">
                        <p className="text-accent-orange text-xs font-bold uppercase tracking-widest mb-6">Contact</p>
                        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            Let&apos;s talk about your business.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
                            Book a free 30-minute call, send us a message, or WhatsApp us. You&apos;ll get an honest
                            answer about what will help, and a fixed quote if it makes sense to work together.
                        </p>
                    </div>
                </section>

                {/* Contact details + form */}
                <section className="py-20 relative bg-background-dark">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">Talk to a person</h2>
                                <p className="text-slate-300">
                                    Whether you have a project in mind or just want to know what&apos;s possible, we&apos;re happy to help.
                                </p>
                                <Link
                                    href={bookingHref}
                                    className="inline-flex items-center gap-2 mt-6 orange-gradient text-white font-bold px-6 py-3 rounded-lg"
                                >
                                    <span className="material-symbols-outlined" aria-hidden="true">event</span>
                                    Book a free call
                                </Link>
                            </div>

                            <ul className="grid gap-6">
                                {contactMethods.map((m) => (
                                    <li key={m.title} className="flex items-start gap-5">
                                        <div className="w-12 h-12 rounded-lg bg-primary/40 flex items-center justify-center text-accent-orange flex-shrink-0 border border-white/5">
                                            <span className="material-symbols-outlined" aria-hidden="true">{m.icon}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-1">{m.title}</h3>
                                            <a
                                                href={m.href}
                                                className="text-slate-200 hover:text-accent-orange transition-colors"
                                                {...(m.external && { target: "_blank", rel: "noopener noreferrer" })}
                                            >
                                                {m.value}
                                            </a>
                                            <p className="text-xs text-slate-400 mt-1">{m.note}</p>
                                        </div>
                                    </li>
                                ))}
                                <li className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-lg bg-primary/40 flex items-center justify-center text-accent-orange flex-shrink-0 border border-white/5">
                                        <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">Our bases</h3>
                                        {business.locations.map((loc) => (
                                            <p key={loc.name} className="text-slate-200">
                                                {loc.name}, {loc.region}{" "}
                                                <a
                                                    href={loc.mapsUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-accent-orange text-sm font-bold hover:underline"
                                                >
                                                    Directions
                                                </a>
                                            </p>
                                        ))}
                                        <p className="text-xs text-slate-400 mt-1">Meetings by appointment</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-tr from-accent-orange/20 to-primary/20 rounded-2xl blur-lg opacity-50" />
                            <div className="relative bg-primary/30 border border-white/10 p-8 md:p-10 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
                                <ContactForm variant="full" source="Contact page" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Map (only loaded on this page) */}
                <section className="relative h-[450px] w-full bg-background-dark" aria-label="Map of our locations">
                    <div className="absolute inset-0">
                        <LocationMapWrapper />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
