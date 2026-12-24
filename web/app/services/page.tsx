import Link from "next/link";
import Geyser from "@/components/Geyser";
import JsonLd from "@/components/JsonLd";
import Pic from "@/components/Pic";
import Shell, { type ThemeName } from "@/components/Shell";
import { prices, rand } from "@/data/pricing";
import { extras, projects, sites, type Img } from "@/data/work";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Software, app and website development",
    description: "Custom software, app development, web design and automation for businesses in Cape Town, on the West Coast and abroad. Designed and built by one studio.",
    path: "/services",
});

const [fieldio] = projects;

const SERVICES: { id: string; href: string; more: string; name: string; theme: ThemeName; text: string; gets: string[]; img?: Img; from: number; extra?: string }[] = [
    {
        id: "systems",
        href: "/services/business-systems",
        more: "More about custom business software",
        name: "Business systems",
        theme: "white",
        text: "For work that has outgrown notebooks, spreadsheets and WhatsApp groups. We sit down with how it's done now, then build one place for it.",
        gets: ["Job cards, inspections and checklists", "Stock, vehicles and equipment", "Quotes, invoices and payments", "Sign-in, user roles and reports"],
        img: fieldio.screens[0].images[0],
        from: prices[2].from,
    },
    {
        id: "apps",
        href: "/services/apps",
        more: "More about app development",
        name: "Apps and products",
        theme: "ash",
        text: "For your team in the field, your customers, or a product you want to sell. We design and build our own products too, so we think like owners.",
        gets: ["Product design and prototypes", "Phone apps that work without signal", "Web apps and customer portals", "Hosting, updates and support"],
        img: extras.form,
        from: prices[2].from,
    },
    {
        id: "websites",
        href: "/services/websites",
        more: "More about web design",
        name: "Websites",
        theme: "white",
        text: "A site that says what you do in the first few seconds and makes it easy to get in touch. Custom-built, or WordPress if you want to edit it yourself.",
        gets: ["Design made for your business", "Built for phones first", "Search basics and Google Business setup", "Bookings, shops and quote calculators"],
        img: sites[1].image,
        from: prices[0].from,
        extra: `, or ${rand(prices[1].from)} with bookings, a shop or a calculator`,
    },
    {
        id: "automation",
        href: "/services/automation",
        more: "More about automation",
        name: "Automation and AI",
        theme: "ash",
        text: "Usually part of a bigger system, sometimes a small job on its own. If a plain rule does the job better than AI, we use the plain rule, like this geyser check.",
        gets: ["Reminders and follow-ups", "Drafting documents and replies", "Sorting and answering enquiries", "Connecting the tools you already use"],
        from: 0,
    },
];

const STEPS = [
    ["Show us how you do it now", "The notebook, the spreadsheet, the WhatsApp group. The messy version is the useful one."],
    ["Get a fixed quote", "What we'll build, what it costs and when it's done, before any work starts."],
    ["Use it while we build it", "You get working screens early, so changes happen while they're still cheap."],
    ["We keep it running", "Hosting, updates and fixes, or a clean handover if you'd rather run it yourself."],
];

export default function Services() {
    return (
        <Shell theme="ember">
            <JsonLd graph={[crumbs({ name: "Services", path: "/services" })]} />
            <section data-theme="ember" className="px-(--pad) pt-(--top) pb-(--s-5)">
                <h1 className="max-w-[11em]">Software built around how you work.</h1>
                <p className="lede mt-8">Custom software, apps and websites, designed and built on the West Coast and in Cape Town for clients anywhere. You bring the problem. We handle the design, the code and the running of it.</p>
            </section>

            {SERVICES.map((s) => {
                const tall = s.img && s.img.h > s.img.w;
                return (
                    <section key={s.id} id={s.id} data-theme={s.theme} className="sec">
                        <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:items-center">
                            <div>
                                <h2>{s.name}</h2>
                                <p className="lede mt-6">{s.text}</p>
                                <ul className="mt-7 grid gap-2 font-semibold">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                                <p className="mt-7">{s.from ? <>From {rand(s.from)}{s.extra}. <Link className="underline underline-offset-4" href="/pricing">See pricing</Link></> : "Quoted per job."}</p>
                                <Link className="link mt-2" href={s.href}>{s.more}</Link>
                            </div>
                            {s.img ? (
                                <div>
                                    <Pic img={s.img} className={tall ? "phone mx-auto max-w-[300px]" : "shot"} />
                                    {s.id !== "websites" && <p className={`sample ${tall ? "text-center" : ""}`}>Shown with sample data.</p>}
                                </div>
                            ) : <Geyser />}
                        </div>
                    </section>
                );
            })}

            <section className="sec" data-theme="char">
                <h2>How a project goes</h2>
                <ol className="mt-(--s-4) grid gap-x-(--col) gap-y-11 md:grid-cols-2">
                    {STEPS.map(([title, text], i) => (
                        <li key={title} className="grid grid-cols-[2.2em_1fr]">
                            <span className="text-lg-step font-extrabold text-ember" aria-hidden="true">{i + 1}</span>
                            <div>
                                <h3>{title}</h3>
                                <p className="soft mt-2">{text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </Shell>
    );
}
