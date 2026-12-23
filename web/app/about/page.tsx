import type { Metadata } from "next";
import Image from "next/image";
import Shell from "@/components/Shell";
import { business } from "@/data/business";

export const metadata: Metadata = {
    title: "Studio: who you'll be working with",
    description: "Ignis Intellect is a software development and design studio in the Western Cape, run by Enrique Austin. West Coast and Cape Town, working with clients anywhere.",
    alternates: { canonical: "/about" },
};

const BEFORE = [
    ["Systems for a working plumbing company", "The apps WFH Plumbing uses for inspections, job cards, stock and vehicle checks."],
    ["RFID ticketing at state fairs", "Part of the software behind about 400\u00a0000 wristbands a week at fairs across North America."],
    ["DevOps for banks", "Releases and servers on closed networks, where a careless update isn't an option."],
];

const BELIEFS = [
    ["Watch the work first", "Software goes wrong when nobody looked at how the job is really done. We start there."],
    ["Design is part of the build", "If someone needs training to use a screen, we redraw the screen."],
    ["Small first, then more", "One useful thing in people's hands beats a big plan in a document."],
    ["You're never locked in", "If you want to move on, you get a clean handover and documentation."],
];

export default function About() {
    return (
        <Shell theme="char">
            <section data-theme="char" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1 className="max-w-[12em]">You deal with the person who writes the code.</h1>
                <div className={business.founderPhoto ? "split-top mt-(--s-5)" : "mt-(--s-5)"}>
                    {business.founderPhoto && <Image src={business.founderPhoto} width={1000} height={1250} alt="Enrique Austin" className="h-auto w-full rounded-lg" />}
                    <div>
                        <p className="statement">
                            I&apos;m Enrique Austin. Ignis Intellect is my software development and design studio. I design the screens, write the code and look after the systems once they&apos;re live.
                        </p>
                        <p className="soft mt-8">
                            We&apos;re based in the Western Cape, between the West Coast and Cape Town, and we work with clients anywhere in the world. Around here we can come and see how you work. Everywhere else, a video call does the job.
                        </p>
                    </div>
                </div>
            </section>
            <section className="sec" data-theme="ash">
                <h2>Where the experience comes from</h2>
                <dl className="lines mt-(--s-3)">
                    {BEFORE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
                </dl>
            </section>
            <section className="sec split-top" data-theme="white">
                <h2>How we like to work</h2>
                <ul className="grid gap-(--s-3)">
                    {BELIEFS.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="mt-2 max-w-[34em]">{d}</p></li>)}
                </ul>
            </section>
        </Shell>
    );
}
