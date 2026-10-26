import { business } from "@/data/business";

export default function Stats() {
    const stats = [
        { value: business.stats.yearsExperience, label: "Years Building for the Web", highlight: false },
        { value: business.stats.projectsDelivered, label: "Projects Delivered", highlight: true },
        { value: business.stats.responseTime, label: "Average Response Time", highlight: false },
    ];

    return (
        <section className="py-20 bg-background-dark border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <dl className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center flex flex-col-reverse">
                            <dt className="text-slate-300 font-medium uppercase tracking-widest text-xs">
                                {stat.label}
                            </dt>
                            <dd className={`text-4xl md:text-5xl font-black mb-2 font-heading ${stat.highlight ? "text-accent-orange" : "text-white"}`}>
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
