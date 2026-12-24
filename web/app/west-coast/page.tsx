import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Pic from "@/components/Pic";
import Questions from "@/components/Questions";
import ServiceLinks from "@/components/ServiceLinks";
import Shell from "@/components/Shell";
import { prices, rand } from "@/data/pricing";
import { extras } from "@/data/work";
import { crumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Web design and software, Cape West Coast",
    description: "Web design, apps and custom software for businesses on the Cape West Coast, from Malmesbury to Vredenburg, Saldanha, Langebaan and Velddrif.",
    path: "/west-coast",
});

const NEAR: [string, string][] = [
    ["We come and look", "We watch how a job moves from the phone call to the invoice, at your place. You don't have to explain it in a document."],
    ["We test it where it's used", "In the workshop, at reception or on site, with the phones your people already carry."],
    ["You know who to call", "The person who came to see you is the person who writes the code."],
];

const QUESTIONS: [string, string][] = [
    ["Which towns do you cover?", "Vredenburg, Saldanha, Langebaan, Velddrif, Malmesbury and the places in between, as well as Cape Town. If you're further up the coast, ask. A lot can be done over a video call."],
    ["Do you build small websites too?", `Yes. A website for a local business starts at ${rand(prices[0].from)}, with a fixed quote before we begin.`],
    ["Do we have to meet in person?", "No. Some people prefer WhatsApp and a call, and that works too. For a bigger system we like to see the work being done at least once."],
    ["Can you help with our Google listing?", "Yes. For a local business the listing on the map matters as much as the website. We set up both so the details match."],
];

export default function WestCoast() {
    return (
        <Shell theme="char">
            <JsonLd graph={[crumbs({ name: "West Coast", path: "/west-coast" })]} />
            <section data-theme="char" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1 className="max-w-[11em]">Web design and software on the West Coast.</h1>
                <p className="lede mt-8">We design and build websites, apps and business systems for companies from Malmesbury to Saldanha Bay. You get someone who can drive over and see how you work.</p>
            </section>
            <section className="sec" data-theme="white">
                <div className="grid grid-cols-1 gap-x-(--col) gap-y-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:items-center">
                    <div>
                        <h2>What being close by changes</h2>
                        <ul className="mt-(--s-4) grid gap-(--s-3)">
                            {NEAR.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="soft mt-2">{text}</p></li>)}
                        </ul>
                    </div>
                    <div>
                        <Pic img={extras.form} className="phone mx-auto max-w-[300px]" />
                        <p className="sample text-center">An inspection form we built for WFH Plumbing. Sample data.</p>
                    </div>
                </div>
            </section>
            <Questions items={QUESTIONS} />
            <section className="sec" data-theme="white">
                <h2>What we can do for you</h2>
                <ServiceLinks />
                <Link className="link mt-6" href="/work">See our work</Link>
            </section>
        </Shell>
    );
}
