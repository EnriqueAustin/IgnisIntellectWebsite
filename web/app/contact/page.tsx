import type { Metadata } from "next";
import Brief from "@/components/Brief";
import Shell from "@/components/Shell";
import { business } from "@/data/business";

export const metadata: Metadata = {
    title: "Contact: start a project",
    description: `Tell us what's eating your time. WhatsApp ${business.phoneDisplay} or email ${business.email}.`,
    alternates: { canonical: "/contact" },
};

export default function Contact() {
    return (
        <Shell theme="ember" close={false}>
            <section data-theme="ember" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1 className="max-w-[9em]">What&apos;s eating your time?</h1>
                <p className="lede mt-7 mb-(--s-4)">Pick what fits and we&apos;ll start the message for you. We&apos;re here {business.hours}.</p>
                <Brief />
            </section>
        </Shell>
    );
}
