import Link from "next/link";
import Guide from "@/components/Guide";
import PaperToApp from "@/components/PaperToApp";
import { pageMeta } from "@/lib/seo";

const page = {
    title: "Moving from paper job cards to an app",
    description: "How to replace paper job cards with an app without upsetting the people who use them. Lessons from a South African plumbing company that is doing it now.",
    path: "/guides/paper-job-cards-to-app",
    published: "2026-12-24",
};
export const metadata = pageMeta(page);

export default function PaperGuide() {
    return (
        <Guide
            {...page}
            intro="Move one form at a time, keep the questions people already know, and make sure it works without signal. That is what we've learned from moving WFH Plumbing, our founder's family business, off paper."
            after={
                <section className="sec split-top" data-theme="ash">
                    <div>
                        <h2>Same questions. No pen.</h2>
                        <p className="lede mt-5">One section of the paper inspection list, and the same section in the app.</p>
                    </div>
                    <PaperToApp />
                </section>
            }
        >
            <h2>1. Start with one form</h2>
            <p>Don&apos;t try to replace everything on a Monday morning. WFH started with home inspections. Job cards, bakkie stock and vehicle checks came after that, once people were used to the app.</p>
            <p>Pick the form that causes the most retyping or the most phone calls. If it goes well, the team will ask for the next one.</p>

            <h2>2. Keep the questions in the same order</h2>
            <p>People know the paper form by heart. If the app asks the same things in the same order, there is very little to learn. Improve the form later, when nobody is nervous about it.</p>

            <h2>3. Tap, don&apos;t type</h2>
            <p>Nobody wants to type with wet hands. Use big Yes, No and N/A buttons, and pick materials from a list. WFH&apos;s list shows the size first, because that is how plumbers think about fittings and how the paper sheet was laid out.</p>

            <h2>4. Plan for no signal</h2>
            <p>A job card that only works online will fail in the first basement. Save everything on the phone first and send it later. WFH&apos;s phones work offline all day and send their job cards when they&apos;re back on the office Wi-Fi.</p>

            <h2>5. Decide who sees prices</h2>
            <p>At WFH, prices are never sent to the phones. The team picks materials and quantities, and the office does the pricing. A lost phone can&apos;t give the price list away.</p>

            <h2>6. Give the office something it recognises</h2>
            <p>The office files job cards for invoicing and legal reasons. So the app makes a signed PDF that keeps the layout of the old card. The way people work in the field can change without changing the filing.</p>

            <h2>7. Expect changes in the first few weeks</h2>
            <p>Real use shows you what the meetings missed. At WFH the app had to ask for metres when someone adds pipe, and teams needed to be able to fix a job card until it reached the office. Leave time and budget for that.</p>

            <h2>Buy an app or build one?</h2>
            <p>If your job cards are much like everyone else&apos;s, a ready-made job card app is the cheaper way to start. Ours is called <Link href="/work/fieldio">Fieldio</Link>, and it&apos;s made for South African trades.</p>
            <p>If your forms are unusual, or they have to fit with the way your office already runs, a <Link href="/services/business-systems">custom system</Link> may suit you better. We&apos;ve written about <Link href="/guides/custom-software-cost-south-africa">what that costs</Link> too, and you can see <Link href="/work/wfh-plumbing">what we built for WFH</Link>.</p>
        </Guide>
    );
}
