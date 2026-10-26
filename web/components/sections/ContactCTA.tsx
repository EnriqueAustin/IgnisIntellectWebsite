import Link from "next/link";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import ContactForm from "@/components/ui/ContactForm";
import { business, bookingHref, whatsappUrl } from "@/data/business";

export default function ContactCTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            <BackgroundVideo
                src="/videos/background-videos/StructureNeon.mp4"
                poster="/videos/posters/StructureNeon"
                autoPlay
            />
            <div className="absolute inset-0 bg-primary/80 z-[1]" />
            <div className="absolute right-0 top-0 w-1/3 h-full orange-gradient opacity-10 blur-[100px] rounded-full z-[1]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                            Let&apos;s talk about your business.
                        </h2>
                        <p className="text-xl text-slate-200 mb-8">
                            A free 30-minute call. We&apos;ll look at what you have now, tell you honestly what would
                            make the biggest difference, and give you a fixed quote. No pressure.
                        </p>
                        <div className="flex flex-col gap-4 text-slate-200">
                            <Link href={bookingHref} className="flex items-center gap-4 hover:text-accent-orange transition-colors">
                                <span className="material-symbols-outlined text-accent-orange" aria-hidden="true">event</span>
                                Book a call
                            </Link>
                            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-accent-orange transition-colors">
                                <span className="material-symbols-outlined text-accent-orange" aria-hidden="true">chat</span>
                                WhatsApp {business.phoneDisplay}
                            </a>
                            <a href={`mailto:${business.email}`} className="flex items-center gap-4 hover:text-accent-orange transition-colors">
                                <span className="material-symbols-outlined text-accent-orange" aria-hidden="true">mail</span>
                                {business.email}
                            </a>
                            <p className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-accent-orange" aria-hidden="true">location_on</span>
                                {business.locations.map((l) => l.name).join(" & ")}, Western Cape
                            </p>
                        </div>
                    </div>

                    <div className="bg-background-dark p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl">
                        <ContactForm source="Home page" />
                    </div>
                </div>
            </div>
        </section>
    );
}
