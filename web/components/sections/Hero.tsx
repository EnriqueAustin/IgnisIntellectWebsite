import Link from "next/link";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import { bookingHref } from "@/data/business";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background-dark">
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/85 to-transparent z-10" />
                <BackgroundVideo
                    src="/videos/hero.mp4"
                    poster="/videos/posters/hero"
                    className="w-full h-full object-cover opacity-40"
                    autoPlay
                />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background-dark to-transparent z-10" />
                <div className="hero-glow absolute inset-0" />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-3xl animate-fade-up">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-orange/10 border border-accent-orange/20 mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-orange" />
                        </span>
                        <span className="text-accent-orange text-xs font-bold uppercase tracking-widest">
                            West Coast &amp; Cape Winelands
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6">
                        Websites &amp; AI that bring you{" "}
                        <span className="text-accent-orange">more bookings</span>{" "}
                        and customers.
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                        We build fast websites and WhatsApp AI assistants for South African hospitality, trade and
                        service businesses. Websites from <strong className="text-white">R800/month</strong>, no
                        big upfront cost.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href={bookingHref}
                            className="orange-gradient text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-[0_0_30px_-5px_#ff6b00] transition-all flex items-center justify-center gap-2"
                        >
                            Book a Free Call
                            <span className="material-symbols-outlined" aria-hidden="true">trending_flat</span>
                        </Link>
                        <Link
                            href="/services/web-development#pricing"
                            className="bg-transparent border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center"
                        >
                            See Plans &amp; Pricing
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
