import type { Metadata } from "next";
import Link from "next/link";
import Burn from "@/components/Burn";
import Geyser from "@/components/Geyser";
import Pic from "@/components/Pic";
import Shell from "@/components/Shell";
import { prices, rand } from "@/data/pricing";
import { projects, sites, type Img } from "@/data/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const [fieldio, propertyos, wfh, aeroglow] = projects;

const SERVICES = [
    { href: "/services#systems", name: "Business systems", text: "Job cards, inspections, stock, bookings and quotes in one place, instead of notebooks, spreadsheets and WhatsApp groups." },
    { href: "/services#apps", name: "Apps and products", text: "Phone and web apps for your team or your customers, from first sketch to working product." },
    { href: "/services#websites", name: "Websites", text: "Quick on a phone, clear about what you do, and easy to enquire from." },
    { href: "/services#automation", name: "Automation and AI", text: "Follow-ups, document drafts, sorting enquiries. We add it where it takes work away." },
];

const WALL: { name: string; note: string; img: Img }[] = [
    { name: "AeroGlow", note: "Marking damage on a car", img: aeroglow.phone },
    { name: "Fieldio", note: "Running a job on site", img: fieldio.parts[1].images[1] },
    { name: "WFH Plumbing", note: "Inspecting a new house", img: wfh.parts[0].images[0] },
    { name: "PropertyOS", note: "Checking who's in tonight", img: propertyos.phone },
];

export default function Home() {
    return (
        <Shell theme="ember">
            <section className="hero" data-theme="ember">
                <div>
                    <h1>We turn paperwork into software.</h1>
                    <p className="lede">Ignis Intellect is a software development and design studio. We design and build the systems, apps and websites businesses run on.</p>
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
                    <Pic img={fieldio.phone} className="phone" />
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
                    <Pic img={propertyos.parts[1].images[0]} className="desk" />
                    <Pic img={propertyos.phone} className="phone" />
                </div>
                <p className="sample">Shown with a demo company and sample data.</p>
            </section>

            <section className="sec" data-theme="char">
                <div className="grid grid-cols-1 gap-x-(--col) gap-y-14 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
                    <div>
                        <h2>WFH Plumbing runs its day on tools we built.</h2>
                        <p className="lede soft mt-7">{wfh.intro} WFH is our founder&apos;s family business, so we hear about it quickly when something doesn&apos;t work.</p>
                        <div className="actions mt-6"><Link className="link" href="/work/wfh-plumbing">See what we built for WFH</Link></div>
                    </div>
                    <Geyser />
                </div>
            </section>

            <section className="sec">
                <div className="split">
                    <h2>One studio designs it and builds it.</h2>
                    <p className="lede">The person who draws the screen also writes the code behind it. Nothing gets lost in a handover, and what you approve is what you get.</p>
                </div>
                <div className="wall mt-[clamp(40px,5vw,72px)]" tabIndex={0} role="group" aria-label="Phone screens from four projects">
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
                <dl className="lines mt-[clamp(28px,3vw,48px)]">
                    {SERVICES.map((s) => (
                        <div key={s.name}>
                            <dt><Link className="big" href={s.href}>{s.name}</Link></dt>
                            <dd>{s.text}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="sec">
                <div className="split mb-[clamp(36px,4vw,64px)]">
                    <h2>Websites, too</h2>
                    <p className="lede">Each one looks like the business it belongs to, not like the studio that made it.</p>
                </div>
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

            <section className="sec split" data-theme="white">
                <h2>A fixed quote before any work starts.</h2>
                <div>
                    <p className="lede">Websites start at {rand(prices[0].from)}. A first version of a custom system starts at {rand(prices[2].from)}.</p>
                    <Link className="link mt-3" href="/pricing">See all prices</Link>
                </div>
            </section>
        </Shell>
    );
}
