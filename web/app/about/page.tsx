import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";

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
            <section data-theme="char" className="px-(--pad) pt-[clamp(130px,15vw,210px)] pb-(--gap)">
                <h1 className="max-w-[12em]">You deal with the person who writes the code.</h1>
                <div className="split mt-[clamp(48px,6vw,88px)] !items-start">
                    <p className="text-[clamp(1.375rem,2.3vw,2.125rem)] leading-[1.3] font-medium tracking-[-0.015em]">
                        I&apos;m Enrique Austin. Ignis Intellect is my software development and design studio. I design the screens, write the code and look after the systems once they&apos;re live.
                    </p>
                    <p className="soft">
                        We&apos;re based in the Western Cape, between the West Coast and Cape Town, and we work with clients anywhere in the world. Around here we can come and see how you work. Everywhere else, a video call does the job.
                    </p>
                </div>
            </section>
            <section className="sec" data-theme="ash">
                <h2>Where the experience comes from</h2>
                <dl className="lines mt-[clamp(28px,3vw,48px)]">
                    {BEFORE.map(([t, d]) => <div key={t}><dt className="!text-[clamp(1.625rem,3.2vw,2.875rem)]">{t}</dt><dd>{d}</dd></div>)}
                </dl>
            </section>
            <section className="sec" data-theme="white">
                <h2>How we like to work</h2>
                <ul className="mt-[clamp(36px,4vw,64px)] grid gap-x-(--col) gap-y-11 md:grid-cols-2">
                    {BELIEFS.map(([t, d]) => <li key={t}><h3 className="!text-2xl">{t}</h3><p className="mt-2 max-w-[34em]">{d}</p></li>)}
                </ul>
                <Link className="link mt-10" href="/services">What we build</Link>
            </section>
        </Shell>
    );
}
