import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
    return (
        <section className="py-24 bg-background-dark relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="What We Do"
                    title="Everything your business needs online"
                    align="center"
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {servicesData.map((service) => (
                        <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="group bg-primary/20 border border-primary/30 rounded-xl p-8 hover:border-accent-orange/50 transition-all duration-300 flex flex-col"
                        >
                            <div className="w-14 h-14 orange-gradient rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-accent-orange/20">
                                <span className="material-symbols-outlined text-white text-3xl" aria-hidden="true">{service.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">{service.features.join(" · ")}</p>
                            <span className="text-accent-orange font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                                Learn more &amp; pricing
                                <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_forward</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
