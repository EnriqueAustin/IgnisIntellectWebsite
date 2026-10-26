"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const FAQS = [
    {
        q: "How much does a website cost?",
        a: "Our Business Website plan is R800/month plus a once-off R2,500 setup fee, and includes hosting, email, maintenance and ongoing changes. If you'd rather pay once, sites start at R4,500 for 1–3 pages and R14,999 for a full 5–10 page site. Custom web apps and AI builds are quoted per project. You always get a fixed quote before we start.",
    },
    {
        q: "How long does a typical project take?",
        a: "A small site takes about 1–2 weeks and a full business site 2–4 weeks. Custom web apps and AI integrations usually take 4–12 weeks depending on scope. You'll get a clear timeline after the discovery call.",
    },
    {
        q: "What does an AI assistant actually do for my business?",
        a: "It depends on your bottleneck. Common examples: a WhatsApp or website assistant that answers routine questions and takes bookings after hours, a lead qualifier that sorts serious enquiries from time-wasters, or an automation that removes a manual copy-and-paste job. We start by looking at how you work before recommending anything.",
    },
    {
        q: "Will ChatGPT and Google's AI recommend my business?",
        a: "More and more customers ask ChatGPT, Gemini or Google's AI Overviews for recommendations instead of searching. Our AI Search Visibility Audit checks whether these tools mention you, and gives you a practical plan to improve it with structured data, content and reviews.",
    },
    {
        q: "Do you only work with West Coast and Winelands clients?",
        a: "No. We're based in Vredenburg and Paarl and meet in person across the Western Cape, but we work remotely with clients across South Africa and abroad.",
    },
    {
        q: "Do you work with international clients?",
        a: "Yes. South Africa (SAST, UTC+2) shares most of the working day with the UK and Europe, so calls and support happen in your hours. We can quote in GBP, EUR or USD on request.",
    },
    {
        q: "What happens after the site or system goes live?",
        a: "We offer support and maintenance plans from R1,499/month covering updates, backups, monitoring and content changes. Or we hand everything over to your team with full documentation. No lock-in contracts.",
    },
    {
        q: "Do you handle hosting, domains and email?",
        a: "Yes. We can set up and manage everything end-to-end, or work with the provider you already use.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-primary/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="FAQs" title="Questions, answered" align="center" className="mb-12" />

                <div className="space-y-4">
                    {FAQS.map((item, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div key={item.q} className="border border-white/10 rounded-xl bg-primary/20 overflow-hidden">
                                <h3>
                                    <button
                                        id={`faq-q-${i}`}
                                        onClick={() => setOpenIndex(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-a-${i}`}
                                        className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left hover:bg-white/5 transition-colors"
                                    >
                                        <span className="text-white font-bold text-base md:text-lg">{item.q}</span>
                                        <span
                                            className={cn(
                                                "material-symbols-outlined text-accent-orange transition-transform duration-200 shrink-0",
                                                isOpen && "rotate-180"
                                            )}
                                            aria-hidden="true"
                                        >
                                            expand_more
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-a-${i}`}
                                    role="region"
                                    aria-labelledby={`faq-q-${i}`}
                                    className={cn(
                                        "grid transition-all duration-300 ease-in-out",
                                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-6 pb-5 text-slate-300 leading-relaxed">{item.a}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: FAQS.map((f) => ({
                            "@type": "Question",
                            name: f.q,
                            acceptedAnswer: { "@type": "Answer", text: f.a },
                        })),
                    }),
                }}
            />
        </section>
    );
}
