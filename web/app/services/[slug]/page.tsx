import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Geyser from "@/components/Geyser";
import JsonLd from "@/components/JsonLd";
import PaperToApp from "@/components/PaperToApp";
import Pic from "@/components/Pic";
import Questions from "@/components/Questions";
import ServiceLinks from "@/components/ServiceLinks";
import Shell from "@/components/Shell";
import { SITE_URL } from "@/data/business";
import { rand } from "@/data/pricing";
import { services, type Service } from "@/data/services";
import { extras, projects, sites } from "@/data/work";
import { crumbs, ORG, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const s = services.find((x) => x.slug === slug);
    return s ? pageMeta({ ...s.seo, path: `/services/${slug}` }) : {};
}

const [, propertyos, , aeroglow] = projects;

const PHONES = [
    { name: "Fieldio", note: "A technician's checklist on site", img: extras.checklist },
    { name: "PropertyOS", note: "The front desk of a guest house", img: propertyos.phone },
    { name: "AeroGlow", note: "Marking damage before a car is cleaned", img: aeroglow.phone },
];

const PROOF: Record<Service["slug"], React.ReactNode> = {
    "business-systems": (
        <section className="sec split-top" data-theme="char">
            <div>
                <h2>One form at a time.</h2>
                <p className="lede soft mt-6">WFH Plumbing, our founder&apos;s family business, started with home inspections. Job cards, bakkie stock and vehicle checks followed. The app is on four teams&apos; phones.</p>
                <Link className="link mt-4" href="/work/wfh-plumbing">See what we built for WFH</Link>
            </div>
            <PaperToApp />
        </section>
    ),
    apps: (
        <section className="sec" data-theme="char">
            <h2 className="mb-(--s-5)">Three apps, three kinds of work</h2>
            <div className="wall" tabIndex={0} role="group" aria-label="Phone screens from three projects">
                {PHONES.map((w) => (
                    <figure key={w.name}>
                        <Pic img={w.img} className="phone" />
                        <figcaption><b>{w.name}</b>{w.note}</figcaption>
                    </figure>
                ))}
            </div>
            <p className="sample">All shown with sample data.</p>
            <Link className="link mt-4" href="/work">See all the work</Link>
        </section>
    ),
    websites: (
        <section className="sec">
            <h2 className="mb-(--s-4)">Some of the sites we&apos;ve built</h2>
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
    ),
    automation: (
        <section className="sec" data-theme="char">
            <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-2 md:items-center">
                <div>
                    <h2>A small rule that saves a phone call</h2>
                    <p className="lede soft mt-6">Is a geyser still under warranty? The answer is in a code on the plate. We wrote the rules down once, so a plumber in a roof gets the answer in seconds. No AI needed.</p>
                </div>
                <Geyser />
            </div>
        </section>
    ),
};

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const s = services.find((x) => x.slug === slug);
    if (!s) notFound();
    const url = `${SITE_URL}/services/${s.slug}`;

    return (
        <Shell theme="ember">
            <JsonLd
                graph={[
                    crumbs({ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }),
                    {
                        "@type": "Service",
                        "@id": `${url}#service`,
                        name: s.name,
                        serviceType: s.name,
                        description: s.seo.description,
                        url,
                        provider: ORG,
                        areaServed: ["Cape Town", "West Coast", "South Africa", "Worldwide"],
                        ...(s.from && { offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: s.from, priceCurrency: "ZAR" } } }),
                    },
                ]}
            />
            <section data-theme="ember" className="px-(--pad) pt-(--top) pb-(--s-5)">
                <h1 className="max-w-[12em]">{s.heading}</h1>
                <p className="lede mt-8">{s.intro}</p>
            </section>

            <section className="sec" data-theme="white">
                <p className="statement">{s.why}</p>
            </section>

            {PROOF[s.slug]}

            <section className="sec split-top" data-theme="white">
                <h2>{s.slug === "websites" ? "What you get" : s.slug === "automation" ? "What we can automate" : "What we can build"}</h2>
                <ul className="grid gap-(--s-3)">
                    {s.parts.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="soft mt-2">{text}</p></li>)}
                </ul>
            </section>

            <section className="sec split-top" data-theme="char">
                <h2>{s.from ? `From ${rand(s.from)}` : "A fixed price, per job"}</h2>
                <div>
                    <p className="lede">{s.cost}</p>
                    <div className="actions mt-6">
                        <Link className="link" href="/pricing">See all prices</Link>
                        {s.guide && <Link className="link" href={s.guide.href}>{s.guide.label}</Link>}
                    </div>
                </div>
            </section>

            <Questions items={s.questions} />

            <section className="sec" data-theme="white">
                <h2>Our other services</h2>
                <ServiceLinks except={s.slug} />
            </section>
        </Shell>
    );
}
