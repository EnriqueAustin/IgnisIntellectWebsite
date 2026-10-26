import siteData from "@/data/site.json";
import SectionHeading from "@/components/ui/SectionHeading";

type Testimonial = {
    quote: string;
    author: string;
    company: string;
    /** Optional link to the original review (e.g. Google review) */
    source?: string;
};

/**
 * Renders only when real testimonials exist in data/site.json → "testimonials".
 * Only add quotes you have permission to publish, with the client's real name and business.
 */
export default function Testimonials() {
    const testimonials = siteData.testimonials as Testimonial[];
    if (testimonials.length === 0) return null;

    return (
        <section className="py-24 bg-background-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="Client Feedback" title="What our clients say" align="center" className="mb-14" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <figure key={t.author} className="p-8 rounded-2xl bg-primary/20 border border-white/10 flex flex-col">
                            <span className="material-symbols-outlined text-accent-orange text-4xl mb-4" aria-hidden="true">format_quote</span>
                            <blockquote className="text-slate-200 leading-relaxed flex-grow">&ldquo;{t.quote}&rdquo;</blockquote>
                            <figcaption className="mt-6">
                                <p className="text-white font-bold">{t.author}</p>
                                <p className="text-slate-400 text-sm">
                                    {t.source ? (
                                        <a href={t.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent-orange">
                                            {t.company}
                                        </a>
                                    ) : (
                                        t.company
                                    )}
                                </p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
