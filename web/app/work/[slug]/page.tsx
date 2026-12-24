import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DamageMap from "@/components/DamageMap";
import Geyser from "@/components/Geyser";
import JsonLd from "@/components/JsonLd";
import Journey from "@/components/Journey";
import PaperToApp from "@/components/PaperToApp";
import Pic from "@/components/Pic";
import Questions from "@/components/Questions";
import Rooms from "@/components/Rooms";
import Shell from "@/components/Shell";
import { SITE_URL, whatsappUrl } from "@/data/business";
import { projects, type Project } from "@/data/work";
import { crumbs, ORG, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const p = projects.find((x) => x.slug === slug);
    if (!p) return {};
    return pageMeta({ ...p.seo, path: `/work/${slug}`, image: { url: `/og/${slug}.jpg`, alt: `${p.name}: ${p.line}` } });
}

export default async function Case({ params }: Props) {
    const { slug } = await params;
    const index = projects.findIndex((x) => x.slug === slug);
    if (index < 0) notFound();
    const p = projects[index];
    const next = projects[(index + 1) % projects.length];

    return (
        <Shell theme={p.theme}>
            <JsonLd
                graph={[
                    crumbs({ name: "Work", path: "/work" }, { name: p.name, path: `/work/${slug}` }),
                    ...(p.ask ? [{
                        "@type": "SoftwareApplication",
                        name: p.name,
                        description: p.seo.description,
                        url: `${SITE_URL}/work/${slug}`,
                        image: SITE_URL + p.desk!.src,
                        applicationCategory: "BusinessApplication",
                        operatingSystem: "Web",
                        publisher: ORG,
                    }] : []),
                ]}
            />
            <Opening project={p} />

            <section className="sec" data-theme="ash">
                <p className="statement">{p.before}</p>
            </section>

            <Feature project={p} />

            {p.does && (
                <section className="sec split-top" data-theme="ash">
                    <h2>{p.does.title}</h2>
                    <ul className="grid gap-(--s-3)">
                        {p.does.items.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="soft mt-2">{text}</p></li>)}
                    </ul>
                </section>
            )}

            <section className="sec split-top" data-theme="white">
                <h2>What we decided, and why</h2>
                <ul className="grid gap-(--s-3)">
                    {p.decisions.map((d) => <li key={d.title}><h3>{d.title}</h3><p className="soft mt-2">{d.text}</p></li>)}
                </ul>
            </section>

            {slug === "wfh-plumbing" && (
                <section className="sec" data-theme="char">
                    <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-2 md:items-center">
                        <div>
                            <h2>Is this geyser still under warranty?</h2>
                            <p className="lede mt-7">The answer is in a code on the serial plate, if you know how to read it. We turned the rules into a check that takes a few seconds in a roof.</p>
                        </div>
                        <Geyser />
                    </div>
                </section>
            )}

            {p.screens.map((part, i) => (
                <section key={part.title} className="sec" data-theme={i % 2 ? "white" : "ash"}>
                    {part.images[0].h > part.images[0].w ? (
                        <div className="split-top">
                            <Words {...part} />
                            <div className="grid max-w-[640px] grid-cols-2 gap-[clamp(16px,4vw,56px)]">
                                {part.images.map((img, n) => <Pic key={img.src} img={img} className={`phone ${n ? "mt-[18%]" : ""}`} />)}
                            </div>
                        </div>
                    ) : (
                        <>
                            <Words {...part} />
                            {part.images.map((img) => <Pic key={img.src} img={img} className="shot mt-(--s-4)" />)}
                        </>
                    )}
                </section>
            ))}

            {p.questions && <Questions items={p.questions} />}

            <section className="sec split-top" data-theme={p.questions ? "white" : p.screens.length % 2 ? "white" : "ash"}>
                <h2>What we did</h2>
                <div>
                    <ul className="text-lg-step grid gap-1.5 font-medium">{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className="soft mt-6">Built with {p.stack}.</p>
                    {p.site && <a className="link mt-3" href={p.site.href} target="_blank" rel="noopener noreferrer">{p.site.label}</a>}
                    <p className="mt-(--s-4)">Next project</p>
                    <Link href={`/work/${next.slug}`} className="text-2xl-step mt-1 inline-block py-1 font-extrabold [font-stretch:118%] hover:underline hover:decoration-4 hover:underline-offset-8">{next.name}</Link>
                </div>
            </section>
        </Shell>
    );
}

function Words({ title, text }: { title: string; text: string }) {
    return (
        <div>
            <h2 className="max-w-[14em]">{title}</h2>
            <p className="lede mt-5">{text}</p>
        </div>
    );
}

function Opening({ project: p }: { project: Project }) {
    const intro = (
        <div>
            <p className="lede">{p.line} {p.intro}</p>
            {p.ask && <a className="btn mt-6" href={whatsappUrl(p.ask.message)} target="_blank" rel="noopener noreferrer">{p.ask.label}</a>}
        </div>
    );

    if (p.slug === "aeroglow") {
        return (
            <section data-theme={p.theme} className="px-(--pad) pt-(--top) pb-(--gap)">
                <DamageMap>
                    <h1>{p.name}</h1>
                    <div className="mt-8">{intro}</div>
                    <h2 className="mt-(--s-4)">{p.feature.title}</h2>
                    <p className="soft mt-3">{p.feature.text}</p>
                </DamageMap>
            </section>
        );
    }

    if (p.desk) {
        return (
            <section data-theme={p.theme} className="product px-(--pad) pt-(--top) pb-(--gap)">
                <div className="split"><h1>{p.name}</h1>{intro}</div>
                <div className="duo">
                    <Pic img={p.desk} className="desk" priority />
                    <Pic img={p.phone} className="phone" />
                </div>
                <p className="sample">Shown with a demo company and sample data.</p>
            </section>
        );
    }

    return (
        <section data-theme={p.theme} className="px-(--pad) pt-(--top) pb-(--gap)">
            <h1>{p.name}</h1>
            <div className="mt-8 grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-[1.15fr_.85fr] md:items-start">
                {intro}
                <div className="mx-auto w-full max-w-[320px] md:-mt-[clamp(0px,12vw,170px)]">
                    <Pic img={p.phone} className="phone" priority />
                    <p className="sample text-center">Shown with sample data.</p>
                </div>
            </div>
        </section>
    );
}

function Feature({ project: p }: { project: Project }) {
    if (p.slug === "aeroglow") return null;
    if (p.slug === "wfh-plumbing") {
        return (
            <section className="sec" data-theme="ember">
                <div className="split-top">
                    <Words {...p.feature} />
                    <PaperToApp />
                </div>
            </section>
        );
    }
    return (
        <section className="sec overflow-hidden" data-theme={p.theme}>
            <h2>{p.feature.title}</h2>
            <p className="lede mt-5 mb-(--s-4)">{p.feature.text}</p>
            {p.slug === "fieldio" ? <Journey /> : <Rooms />}
            <p className="sample">Sample data{p.slug === "fieldio" && ", taken from more than one job"}.</p>
        </section>
    );
}
