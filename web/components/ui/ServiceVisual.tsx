import Image from "next/image";
import type { ServiceDetail } from "@/data/servicesData";

/**
 * Shows a screenshot of our own work when the service has one,
 * otherwise a branded panel listing what's included (no stock imagery).
 */
export default function ServiceVisual({ service }: { service: ServiceDetail }) {
    if (service.image) {
        return (
            <div className="rounded-xl overflow-hidden shadow-2xl bg-primary border border-white/10 relative aspect-video group">
                <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
        );
    }

    return (
        <div className="rounded-xl aspect-video relative overflow-hidden border border-white/10 fiery-gradient p-8 flex flex-col justify-between" aria-hidden="true">
            <div className="absolute -right-10 -bottom-10 text-accent-orange/10">
                <span className="material-symbols-outlined !text-[220px] leading-none">{service.icon}</span>
            </div>
            <div className="w-14 h-14 rounded-xl orange-gradient flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl">{service.icon}</span>
            </div>
            <ul className="relative space-y-2">
                {service.detailedFeatures.slice(0, 4).map((f) => (
                    <li key={f.title} className="flex items-center gap-3 text-slate-100 text-sm md:text-base font-semibold">
                        <span className="material-symbols-outlined text-accent-orange text-lg">{f.icon}</span>
                        {f.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}
