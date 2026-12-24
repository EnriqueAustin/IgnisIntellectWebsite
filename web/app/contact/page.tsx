import Brief from "@/components/Brief";
import Shell from "@/components/Shell";
import { business } from "@/data/business";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
    title: "Contact: start a project",
    description: `Talk to us about custom software, an app or a website. West Coast, Cape Town or anywhere else. WhatsApp ${business.phoneDisplay} or email ${business.email}.`,
    path: "/contact",
});

export default function Contact() {
    return (
        <Shell theme="ember" close={false}>
            <section data-theme="ember" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1 className="max-w-[9em]">What&apos;s eating your time?</h1>
                <p className="lede mt-7 mb-(--s-4)">Pick what fits and we&apos;ll start the message for you. We&apos;re on the West Coast and in Cape Town, here {business.hours}.</p>
                <Brief />
            </section>
        </Shell>
    );
}
