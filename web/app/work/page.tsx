import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Pic from "@/components/Pic";
import Shell from "@/components/Shell";
import { projects, sites } from "@/data/work";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Our work: apps, systems and websites",
    description: "Fieldio, PropertyOS, the systems WFH Plumbing runs on, AeroGlow's vehicle check-in app, and websites we've designed and built.",
    path: "/work",
});

export default function Work() {
    return (
        <Shell theme="ash">
            <JsonLd graph={[crumbs({ name: "Work", path: "/work" })]} />
            <section className="px-(--pad) pt-(--top) pb-(--s-5)" data-theme="ash">
                <h1>Work</h1>
                <p className="lede mt-7">Two products of our own, systems for two businesses we know from the inside, and websites. Screens show demo companies and sample data.</p>
            </section>

            {projects.map((p, i) => (
                <section key={p.slug} data-theme={p.theme} className="overflow-hidden px-(--pad) pt-(--s-5)">
                    <div className="grid grid-cols-1 gap-x-(--col) gap-y-10 md:grid-cols-[1.15fr_.85fr] md:items-center">
                        <div className="md:pb-(--s-5)">
                            <h2 className="!text-(length:--t-2xl)"><Link href={`/work/${p.slug}`}>{p.name}</Link></h2>
                            <p className="lede mt-6">{p.line}</p>
                            <p className="soft mt-3">{p.kind}</p>
                            <Link className="btn mt-8" href={`/work/${p.slug}`} aria-label={`See ${p.name}`}>See the project</Link>
                        </div>
                        <Pic img={p.phone} className="phone mx-auto -mb-[38%] max-w-[330px] md:-mb-[30%]" priority={i === 0} />
                    </div>
                </section>
            ))}

            <section className="sec" id="websites">
                <h2 className="mb-(--s-4)">Websites</h2>
                <div className="sites">
                    {sites.map((s) => (
                        <figure key={s.name}>
                            <Pic img={s.image} />
                            <figcaption>
                                <b>{s.name}</b>{s.note}
                                {s.href && <a className="link !block w-fit !py-2.5" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${s.name} site`}>Visit site</a>}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        </Shell>
    );
}
