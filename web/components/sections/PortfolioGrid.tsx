"use client";

import { useState } from "react";
import Image from "next/image";
import siteData from "@/data/site.json";
import { cn } from "@/lib/utils";
import ProjectTypeBadge from "@/components/ui/ProjectTypeBadge";

const { projects } = siteData.portfolio;
// Only offer filters that actually have projects behind them
const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function PortfolioGrid() {
    const [activeCategory, setActiveCategory] = useState("All");
    const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

    return (
        <>
            <div className="mb-12 flex flex-wrap items-center justify-center gap-3" role="group" aria-label="Filter projects">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={activeCategory === category}
                        className={cn(
                            "h-10 rounded-full px-6 text-sm font-medium transition-all",
                            activeCategory === category
                                ? "bg-accent-orange text-white shadow-lg shadow-accent-orange/20 font-bold"
                                : "bg-primary/40 border border-white/10 text-slate-200 hover:bg-primary/60 hover:text-white"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((project) => (
                    <article
                        key={project.id}
                        className="group flex flex-col overflow-hidden rounded-xl bg-primary/20 border border-white/10 hover:-translate-y-1 transition-all duration-300 ease-out hover:shadow-2xl hover:shadow-accent-orange/10 hover:border-accent-orange/30"
                    >
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <Image
                                src={project.image}
                                alt={project.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                            <ProjectTypeBadge type={project.type} className="absolute top-4 left-4" />
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                            <p className="text-accent-orange text-xs font-bold tracking-widest uppercase mb-2">
                                {project.tags.join(" • ")}
                            </p>
                            <h2 className="mb-2 text-xl font-bold text-white">{project.title}</h2>
                            <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>

                            <ul className="mb-6 flex items-center gap-3" aria-label="Project focus">
                                {project.tech.map((tech) => (
                                    <li
                                        key={tech.name}
                                        className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-slate-200"
                                    >
                                        <span className="material-symbols-outlined !text-base" aria-hidden="true">{tech.icon}</span>
                                        {tech.name}
                                    </li>
                                ))}
                            </ul>

                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-center w-full rounded-lg bg-white/5 py-3 text-sm font-bold text-white transition-all hover:bg-accent-orange"
                                >
                                    {project.type === "concept" ? "View Demo" : "Visit Website"}
                                    <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}
