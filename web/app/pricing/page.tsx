import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Shell from "@/components/Shell";
import { care, prices, rand } from "@/data/pricing";
import { guides } from "@/data/services";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Website and software prices, South Africa",
    description: `What a website or custom software costs with us. Websites from R${prices[0].from.toLocaleString("en-US")}, custom systems and apps from R${prices[2].from.toLocaleString("en-US")}. Fixed quote before any work starts.`,
    path: "/pricing",
});

const QUESTIONS: [string, string][] = [
    ["Is the quote really fixed?", "Yes, for the work we've agreed on. If you want something extra along the way, we price it first and you decide."],
    ["Why start with a first version?", "One job done well shows you quickly whether the software helps. The next part can then be planned from real use instead of guesses."],
    ["When will we see something working?", "Early. You get working screens while we build, so changes happen while they're still cheap."],
    ["Who owns the code and the data?", "We put ownership in the quote before any work starts. If you ever move on, you get a clean handover and documentation."],
    ["Do you work with businesses outside South Africa?", "Yes. We work remotely with clients anywhere, and in person around Cape Town and the West Coast."],
    ["What does it cost after launch?", `Website care starts at ${rand(care.websiteFrom)} a month and covers hosting, updates and small changes. For a system or app, plan on ${care.systemShare} of the build cost a year.`],
];

export default function Pricing() {
    return (
        <Shell theme="white">
            <JsonLd graph={[crumbs({ name: "Pricing", path: "/pricing" })]} />
            <section data-theme="white" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1>Pricing</h1>
                <p className="lede mt-7">Starting prices for websites, apps and custom software, so you know where you stand before you call. Your own quote is fixed once we&apos;ve agreed what you need.</p>
                <ul className="mt-(--s-4)">
                    {prices.map((p) => (
                        <li key={p.name} className="grid gap-x-(--col) gap-y-3 py-(--s-3) md:grid-cols-[1.15fr_.85fr] md:items-end">
                            <div>
                                <h2 className="!text-(length:--t-lg)">{p.name}</h2>
                                <p className="price mt-2.5">From {rand(p.from)}</p>
                            </div>
                            <p className="max-w-[34em]">{p.what} <strong className="mt-1.5 block">{p.time}</strong></p>
                        </li>
                    ))}
                </ul>
                <p className="soft mt-8">All prices are in South African rand, excluding VAT where it applies.</p>
                <Link className="link mt-2" href={guides.cost.href}>{guides.cost.label}</Link>
            </section>
            <Questions items={QUESTIONS} />
        </Shell>
    );
}
