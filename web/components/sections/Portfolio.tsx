import Link from "next/link";
import Image from "next/image";
import siteData from "@/data/site.json";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectTypeBadge from "@/components/ui/ProjectTypeBadge";

export default function Portfolio() {
    const projects = siteData.portfolio.projects.filter((p) => p.featured);

    return (
        <section className="py-24 bg-background-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <SectionHeading eyebrow="Our Work" title="Recent work" />
                    <Link
                        href="/portfolio"
                        className="px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-all shrink-0"
                    >
                        View Full Portfolio
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <article key={project.id} className="group relative rounded-xl overflow-hidden aspect-[4/5] bg-primary">
                            <Image
                                alt={project.alt}
                                src={project.image}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary from-35% via-primary/90 via-50% to-transparent to-75%" />
                            <ProjectTypeBadge type={project.type} className="absolute top-4 left-4" />
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <p className="text-accent-orange text-xs font-bold tracking-widest uppercase mb-2">
                                    {project.tags.join(" • ")}
                                </p>
                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-slate-300 text-sm mb-4 line-clamp-2">{project.description}</p>
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-white text-sm font-bold hover:text-accent-orange transition-colors"
                                    >
                                        Visit site
                                        <span className="material-symbols-outlined text-base" aria-hidden="true">north_east</span>
                                        <span className="sr-only">(opens {project.title} in a new tab)</span>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
