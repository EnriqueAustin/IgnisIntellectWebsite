import Image from "next/image";
import Link from "next/link";
import { bookingHref } from "@/data/business";

export const FOUNDER = {
    name: "Enrique Austin",
    role: "Founder & AI Lead",
    image: "/enriqueaustin.jpeg",
    linkedin: "https://www.linkedin.com/in/enrique-austin-953a71156/",
};

export default function Founder() {
    return (
        <section className="py-24 bg-primary/5 border-y border-white/5">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 items-center">
                    <div className="relative w-48 h-48 md:w-60 md:h-60 mx-auto rounded-2xl overflow-hidden border border-white/10">
                        <Image
                            src={FOUNDER.image}
                            alt={`Portrait of ${FOUNDER.name}, ${FOUNDER.role} at Ignis Intellect`}
                            fill
                            sizes="240px"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-3">Who You&apos;ll Work With</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5">
                            A small team, so you deal with the people doing the work.
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Ignis Intellect is run from Vredenburg and Paarl. When you contact us you speak to the people
                            who plan, design and build your project. No sales layers and no handing you off to a stranger.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <div>
                                <p className="text-white font-bold">{FOUNDER.name}</p>
                                <p className="text-slate-400 text-sm">{FOUNDER.role}</p>
                            </div>
                            <a
                                href={FOUNDER.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent-orange text-sm font-bold hover:underline"
                            >
                                LinkedIn profile<span className="sr-only"> of {FOUNDER.name} (opens in a new tab)</span>
                            </a>
                            <Link
                                href={bookingHref}
                                className="ml-auto orange-gradient text-white px-6 py-3 rounded-lg font-bold text-sm"
                            >
                                Book a free call
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
