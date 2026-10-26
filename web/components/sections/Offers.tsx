import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import { business } from "@/data/business";
import SectionHeading from "@/components/ui/SectionHeading";

const webDev = servicesData.find((s) => s.slug === "web-development")!;
const websitePlan = webDev.pricing.find((t) => t.featured)!;

const ai = servicesData.find((s) => s.slug === "ai-automation")!;
const whatsappTier = ai.pricing.find((t) => t.features.some((f) => f.includes("WhatsApp")))!;

const WHATSAPP_POINTS = [
    "Answers enquiries on WhatsApp and your website, 24/7",
    "Takes bookings and quote requests while you're on the job",
    "Hands over to you when a real person is needed",
    "Sends leads straight to your phone, email or CRM",
];

export default function Offers() {
    return (
        <section className="py-24 bg-primary/10 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Start Here"
                    title={<>Two ways we help most <span className="text-accent-orange">South African</span> businesses</>}
                    description="No big upfront bill, no jargon. Pick the one that solves your biggest headache today."
                    className="mb-14"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Website plan */}
                    <article className="relative flex flex-col rounded-2xl border border-accent-orange/40 bg-gradient-to-br from-accent-orange/10 via-transparent to-transparent p-8 md:p-10 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 orange-gradient" />
                        <span className="material-symbols-outlined text-accent-orange text-4xl mb-4" aria-hidden="true">language</span>
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-2">A website that works for you</h3>
                        <p className="text-slate-300 mb-6">{websitePlan.description}</p>
                        <p className="mb-6">
                            <span className="text-white text-5xl font-black">{websitePlan.price}</span>
                            <span className="text-slate-300 text-xl">{websitePlan.period}</span>
                            {websitePlan.setupFee && (
                                <span className="block text-accent-orange font-semibold text-sm mt-1">+ {websitePlan.setupFee}</span>
                            )}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 flex-grow">
                            {websitePlan.features.slice(0, 8).map((f) => (
                                <li key={f} className="flex items-start gap-2 text-slate-200 text-sm">
                                    <span className="material-symbols-outlined text-accent-orange text-lg shrink-0" aria-hidden="true">check_circle</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/services/web-development#pricing"
                            className="self-start orange-gradient text-white px-8 py-4 rounded-lg font-bold hover:shadow-[0_0_30px_-5px_#ff6b00] transition-all"
                        >
                            See the website plan
                        </Link>
                    </article>

                    {/* WhatsApp AI */}
                    <article className="relative flex flex-col rounded-2xl border border-white/10 bg-background-dark/60 p-8 md:p-10 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-[#25D366]" />
                        <span className="material-symbols-outlined text-[#25D366] text-4xl mb-4" aria-hidden="true">forum</span>
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-2">A WhatsApp AI assistant</h3>
                        <p className="text-slate-300 mb-6">
                            Your customers already message you on WhatsApp. An AI assistant replies instantly, day or night,
                            so you stop losing enquiries to whoever answers first.
                        </p>
                        <p className="mb-6">
                            <span className="text-slate-300 text-sm block">From</span>
                            <span className="text-white text-5xl font-black">{whatsappTier.price}</span>
                            <span className="text-slate-300 text-xl"> once-off</span>
                        </p>
                        <ul className="grid grid-cols-1 gap-3 mb-8 flex-grow">
                            {WHATSAPP_POINTS.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-slate-200 text-sm">
                                    <span className="material-symbols-outlined text-[#25D366] text-lg shrink-0" aria-hidden="true">check_circle</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/services/ai-automation"
                            className="self-start border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold transition-all"
                        >
                            How the AI assistant works
                        </Link>
                    </article>
                </div>

                <p className="text-slate-400 text-sm mt-8">{business.pricingNote}</p>
            </div>
        </section>
    );
}
