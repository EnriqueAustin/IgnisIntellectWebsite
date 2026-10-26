import { business } from "@/data/business";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Locations() {
    return (
        <section className="py-24 bg-background-dark border-t border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-orange/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <SectionHeading
                        eyebrow="Where We Are"
                        title="Two bases, one team."
                        description="West Coast and Winelands roots. We meet in person across the Western Cape and work remotely with clients across South Africa and abroad. South Africa is on UK and European working hours, so overseas clients get same-day answers."
                    />

                    <div className="space-y-4">
                        {business.locations.map((loc) => (
                            <a
                                key={loc.name}
                                href={loc.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-4 p-5 rounded-xl bg-primary/20 border border-white/5 hover:border-accent-orange/30 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-lg bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center text-accent-orange flex-shrink-0">
                                    <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold">{loc.name}, {loc.region}</h3>
                                    <p className="text-slate-300 text-sm">{loc.description}</p>
                                    <p className="text-accent-orange text-sm font-bold mt-1">Get directions →</p>
                                </div>
                            </a>
                        ))}
                        <div className="flex items-start gap-4 p-5">
                            <div className="w-11 h-11 rounded-lg flex items-center justify-center text-accent-orange flex-shrink-0">
                                <span className="material-symbols-outlined" aria-hidden="true">schedule</span>
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Working Hours</h3>
                                <p className="text-slate-300 text-sm">{business.hours}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
