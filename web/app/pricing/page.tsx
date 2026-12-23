import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { care, prices, rand } from "@/data/pricing";

export const metadata: Metadata = {
    title: "Pricing: websites, apps and custom software",
    description: `Websites from R${prices[0].from.toLocaleString("en-US")}, custom systems and apps from R${prices[2].from.toLocaleString("en-US")}. Fixed quote before any work starts.`,
    alternates: { canonical: "/pricing" },
};

const QUESTIONS = [
    ["Is the quote really fixed?", "Yes, for the work we've agreed on. If you want something extra along the way, we price it first and you decide."],
    ["Why start with a first version?", "One job done well shows you quickly whether the software helps. The next part can then be planned from real use instead of guesses."],
    ["Do you work with businesses outside South Africa?", "Yes. We work remotely with clients anywhere, and in person around Cape Town and the West Coast."],
    ["What does it cost after launch?", `Website care starts at ${rand(care.websiteFrom)} a month and covers hosting, updates and small changes. For a system or app, plan on ${care.systemShare} of the build cost a year.`],
];

export default function Pricing() {
    return (
        <Shell theme="white">
            <section data-theme="white" className="px-(--pad) pt-[clamp(130px,15vw,210px)] pb-(--gap)">
                <h1>Pricing</h1>
                <p className="lede mt-7">Starting prices, so you know where you stand before you call. Your own quote is fixed once we&apos;ve agreed what you need.</p>
                <ul className="mt-[clamp(48px,6vw,88px)]">
                    {prices.map((p) => (
                        <li key={p.name} className="grid gap-x-(--col) gap-y-3 py-[clamp(24px,2.6vw,38px)] md:grid-cols-[1.15fr_.85fr] md:items-baseline">
                            <div>
                                <h2 className="!text-[clamp(1.5rem,2.4vw,2.125rem)]">{p.name}</h2>
                                <p className="price mt-2.5">From {rand(p.from)}</p>
                            </div>
                            <p className="max-w-[34em]">{p.what} <strong className="mt-1.5 block">{p.time}</strong></p>
                        </li>
                    ))}
                </ul>
                <p className="mt-8">All prices are in South African rand, excluding VAT where it applies.</p>
            </section>
            <section className="sec" data-theme="ash">
                <h2>Before you ask</h2>
                <dl className="mt-[clamp(36px,4vw,64px)] grid gap-x-(--col) gap-y-11 md:grid-cols-2">
                    {QUESTIONS.map(([q, a]) => (
                        <div key={q}>
                            <dt className="text-xl leading-tight font-bold">{q}</dt>
                            <dd className="mt-2.5 max-w-[36em]">{a}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </Shell>
    );
}
