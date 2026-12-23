import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Shell from "@/components/Shell";
import { projects, sites } from "@/data/work";

export const metadata: Metadata = {
    title: "Work: products, business systems and websites",
    description: "Fieldio, PropertyOS, the systems WFH Plumbing runs on, AeroGlow's vehicle check-in app, and websites we've designed and built.",
    alternates: { canonical: "/work" },
};

export default function Work() {
    return (
        <Shell theme="ash">
            <section className="px-(--pad) pt-[clamp(130px,15vw,210px)] pb-[clamp(48px,6vw,88px)]" data-theme="ash">
                <h1>Work</h1>
                <p className="lede mt-7">Two products of our own, systems for two businesses we know from the inside, and websites. Screens show demo companies and sample data.</p>
            </section>

            {projects.map((p, i) => (
                <section key={p.slug} data-theme={p.theme} className="overflow-hidden px-(--pad) pt-[clamp(48px,6vw,88px)]">
                    <div className="grid grid-cols-1 gap-x-(--col) gap-y-10 md:grid-cols-[1.15fr_.85fr]">
                        <div className="pb-[clamp(0px,6vw,88px)]">
                            <h2 className="!text-[clamp(2.75rem,7vw,6rem)]"><Link href={`/work/${p.slug}`}>{p.name}</Link></h2>
                            <p className="lede mt-6">{p.line}</p>
                            <p className="soft mt-3">{p.kind}</p>
                            <Link className="btn mt-8" href={`/work/${p.slug}`} aria-label={`See ${p.name}`}>See the project</Link>
                        </div>
                        <Pic img={p.phone} className="phone mx-auto -mb-[38%] max-w-[330px] md:-mb-[30%]" priority={i === 0} />
                    </div>
                </section>
            ))}

            <section className="sec" id="websites">
                <h2 className="mb-[clamp(36px,4vw,64px)]">Websites</h2>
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
