import Link from "next/link";
import Burn from "@/components/Burn";
import Geyser from "@/components/Geyser";
import Pic from "@/components/Pic";
import ServiceLinks from "@/components/ServiceLinks";
import Shell from "@/components/Shell";
import { prices, rand } from "@/data/pricing";
import { extras, projects, sites, type Img } from "@/data/work";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Custom software and web design, Cape Town | Ignis Intellect",
    fullTitle: true,
    description: "Software development and design studio on the West Coast and in Cape Town. We design and build custom software, apps and websites. Fixed quotes, from R13,000.",
    path: "/",
});

const [fieldio, propertyos, wfh, aeroglow] = projects;

const WALL: { name: string; note: string; img: Img }[] = [
    { name: "AeroGlow", note: "Marking damage on a car", img: aeroglow.phone },
    { name: "Fieldio", note: "Working through a job on site", img: extras.checklist },
    { name: "WFH Plumbing", note: "Starting the day's forms", img: wfh.phone },
];

export default function Home() {
    return (
        <Shell theme="ember">
            <section className="hero" data-theme="ember">
                <div>
                    <h1>We turn paperwork into software.</h1>
                    <p className="lede">Ignis Intellect is a software development and design studio on the West Coast and in Cape Town. We build custom software, apps and websites for businesses here and abroad.</p>
                    <div className="actions">
                        <Link className="btn" href="/contact">Start a project</Link>
                        <Link className="link" href="/work">See the work</Link>
                    </div>
                </div>
                <Burn />
            </section>

            <section className="sec product" data-theme="fieldio">
                <div className="split">
                    <h2>Fieldio</h2>
                    <div>
                        <p className="lede">{fieldio.line} {fieldio.intro}</p>
                        <div className="actions mt-6"><Link className="btn" href="/work/fieldio">See Fieldio</Link></div>
                    </div>
                </div>
                <div className="duo">
                    <Pic img={fieldio.desk!} className="desk" />
                    <Pic img={extras.signature} className="phone" />
                </div>
                <p className="sample">Shown with a demo company and sample data.</p>
            </section>

            <section className="sec product" data-theme="propertyos">
                <div className="split">
                    <h2>PropertyOS</h2>
                    <div>
                        <p className="lede">{propertyos.line} {propertyos.intro}</p>
                        <div className="actions mt-6"><Link className="btn" href="/work/propertyos">See PropertyOS</Link></div>
                    </div>
                </div>
                <div className="duo flip">
                    <Pic img={extras.calendar} className="desk" />
                    <Pic img={propertyos.phone} className="phone" />
                </div>
                <p className="sample">Shown with a demo company and sample data.</p>
            </section>

            <section className="sec" data-theme="char">
                <div className="grid grid-cols-1 gap-x-(--col) gap-y-14 md:grid-cols-2 md:items-center">
                    <div>
                        <h2>WFH Plumbing is leaving paper behind.</h2>
                        <p className="lede soft mt-7">{wfh.intro} WFH is our founder&apos;s family business, so we hear about it quickly when something doesn&apos;t work.</p>
                        <div className="actions mt-6"><Link className="link" href="/work/wfh-plumbing">See what we built for WFH</Link></div>
                    </div>
                    <Geyser />
                </div>
            </section>

            <section className="sec">
                <p className="statement">
                    <strong>One studio designs it and builds it.</strong> The person who draws the screen also writes the code behind it, so what you approve is what you get.
                </p>
                <div className="wall mt-(--s-5)" tabIndex={0} role="group" aria-label="Phone screens from three projects">
                    {WALL.map((w) => (
                        <figure key={w.name}>
                            <Pic img={w.img} className="phone" />
                            <figcaption><b>{w.name}</b>{w.note}</figcaption>
                        </figure>
                    ))}
                </div>
                <p className="sample">All shown with sample data.</p>
            </section>

            <section className="sec" data-theme="white">
                <h2>What we build</h2>
                <ServiceLinks />
            </section>

            <section className="sec">
                <h2 className="mb-(--s-4)">Websites, too</h2>
                <div className="sites">
                    {sites.slice(0, 2).map((s) => (
                        <figure key={s.name}>
                            <Pic img={s.image} />
                            <figcaption><b>{s.name}</b>{s.note}</figcaption>
                        </figure>
                    ))}
                </div>
                <Link className="link mt-8" href="/work#websites">More websites</Link>
            </section>

            <section className="sec" data-theme="white">
                <p className="statement">
                    Websites from <strong>{rand(prices[0].from)}</strong>. A first system or app from <strong>{rand(prices[2].from)}</strong>. A fixed quote before any work starts.
                </p>
                <Link className="link mt-6" href="/pricing">See all prices</Link>
            </section>
        </Shell>
    );
}
