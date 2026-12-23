import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Geyser from "@/components/Geyser";
import Pic from "@/components/Pic";
import Shell from "@/components/Shell";
import { whatsappUrl } from "@/data/business";
import { projects } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const p = projects.find((x) => x.slug === slug);
    if (!p) return {};
    return { title: `${p.name}: ${p.line.replace(/\.$/, "")}`, description: p.intro, alternates: { canonical: `/work/${slug}` } };
}

export default async function Case({ params }: Props) {
    const { slug } = await params;
    const index = projects.findIndex((x) => x.slug === slug);
    if (index < 0) notFound();
    const p = projects[index];
    const next = projects[(index + 1) % projects.length];

    return (
        <Shell theme={p.theme}>
            <section data-theme={p.theme} className="product px-(--pad) pt-[clamp(120px,13vw,180px)] pb-(--gap)">
                {p.desk ? (
                    <>
                        <div className="split">
                            <h1>{p.name}</h1>
                            <Intro project={p} />
                        </div>
                        <div className="duo">
                            <Pic img={p.desk} className="desk" priority />
                            <Pic img={p.phone} className="phone" priority />
                        </div>
                        <p className="sample">Shown with a demo company and sample data.</p>
                    </>
                ) : (
                    <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-[1.15fr_.85fr] md:items-center">
                        <div>
                            <h1>{p.name}</h1>
                            <div className="mt-8"><Intro project={p} /></div>
                        </div>
                        <Pic img={p.phone} className="phone mx-auto max-w-[340px]" priority />
                        <p className="sample md:col-start-2 md:text-center">Shown with sample data.</p>
                    </div>
                )}
            </section>

            {p.parts.map((part, i) => {
                const phones = part.images[0].h > part.images[0].w;
                return (
                    <section key={part.title} className="sec" data-theme={i % 2 ? "white" : "ash"}>
                        <div className="split">
                            <h2>{part.title}</h2>
                            <p className="lede">{part.text}</p>
                        </div>
                        {phones ? (
                            <div className="wall mt-[clamp(40px,5vw,72px)] !grid-cols-[repeat(3,minmax(0,300px))] justify-around" tabIndex={0} role="group" aria-label={`${p.name} phone screens`}>
                                {part.images.map((img) => <div key={img.src}><Pic img={img} className="phone" /></div>)}
                            </div>
                        ) : (
                            part.images.map((img) => <Pic key={img.src} img={img} className="shot mt-[clamp(40px,5vw,72px)]" />)
                        )}
                    </section>
                );
            })}

            {slug === "wfh-plumbing" && (
                <section className="sec" data-theme="white">
                    <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
                        <div>
                            <h2>Is this geyser still under warranty?</h2>
                            <p className="lede mt-7">The answer is in a code on the serial plate, if you know how to read it. We turned the rules into a check that takes a few seconds in a roof.</p>
                        </div>
                        <Geyser />
                    </div>
                </section>
            )}

            <section className="sec split !items-start" data-theme="ash">
                <h2>What we did</h2>
                <div>
                    <ul className="lede grid gap-1.5">{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className="soft mt-6">Built with {p.stack}.</p>
                    {p.site && <a className="link mt-3" href={p.site.href} target="_blank" rel="noopener noreferrer">{p.site.label}</a>}
                </div>
            </section>

            <Link href={`/work/${next.slug}`} data-theme={next.theme} className="group block px-(--pad) py-[clamp(48px,6vw,88px)]">
                <span className="lede block">Next project</span>
                <span className="mt-2 block text-[clamp(2.75rem,7vw,6rem)] leading-none font-extrabold tracking-[-0.035em] [font-stretch:118%] group-hover:underline group-hover:decoration-4 group-hover:underline-offset-8">{next.name}</span>
            </Link>
        </Shell>
    );
}

function Intro({ project: p }: { project: (typeof projects)[number] }) {
    return (
        <div>
            <p className="lede">{p.line} {p.intro}</p>
            {p.ask && (
                <div className="actions mt-6">
                    <a className="btn" href={whatsappUrl(p.ask.message)} target="_blank" rel="noopener noreferrer">{p.ask.label}</a>
                </div>
            )}
        </div>
    );
}
