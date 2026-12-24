import Link from "next/link";
import Guide from "@/components/Guide";
import { care, prices, rand } from "@/data/pricing";
import { pageMeta } from "@/lib/seo";

const [, , first, full] = prices;
const page = {
    title: "What custom software costs in South Africa",
    description: "What custom software costs in South Africa, what pushes the price up or down, what it costs to run each year, and when you shouldn't build at all.",
    path: "/guides/custom-software-cost-south-africa",
    published: "2026-12-24",
};
export const metadata = pageMeta(page);

export default function CostGuide() {
    return (
        <Guide {...page} intro={`With us, a first version that does one job properly starts at ${rand(first.from)}. A full business system starts at ${rand(full.from)}. Other companies start lower or much higher, so it helps to know what you're paying for.`}>
            <h2>What a first version gets you</h2>
            <p>One job, done from start to finish. For example, a job card that is filled in on a phone, signed by the customer and waiting in the office as a PDF. That includes the phone screens, the office screens, logins and somewhere safe to keep the data. It takes {first.time}.</p>
            <p>A full system is several of those working together: job cards that use up stock, stock that feeds the invoice, and reports across all of it.</p>

            <h2>What pushes the price up</h2>
            <ul>
                <li><strong>More kinds of users.</strong> An owner, an office person, a technician and a customer each need their own screens and their own limits.</li>
                <li><strong>Working without signal.</strong> Saving on the phone is the easy part. Deciding what happens when two people changed the same thing is the work.</li>
                <li><strong>Connecting to other tools.</strong> Accounting, payments and booking sites each have their own rules.</li>
                <li><strong>Old data.</strong> Ten years of spreadsheets, each laid out slightly differently, take time to clean up.</li>
                <li><strong>Rules nobody wrote down.</strong> “Except for that one customer” is a feature, and it needs building.</li>
            </ul>

            <h2>What keeps it down</h2>
            <ul>
                <li>Start with the one form or list that wastes the most time.</li>
                <li>Bring the real paperwork to the first meeting, crossings-out included.</li>
                <li>Have one person who can decide.</li>
                <li>Leave the nice-to-haves until people have used the first part.</li>
            </ul>

            <h2>What it costs each year</h2>
            <p>Software needs hosting, backups, security updates and small changes. We tell clients to plan on {care.systemShare} of the build cost a year. On an {rand(first.from)} first version that is about {rand(first.from * 0.15)} to {rand(first.from * 0.2)} a year.</p>
            <p>Ask about this before you sign anything. A cheap build with no plan for looking after it gets expensive later.</p>

            <h2>When you shouldn&apos;t build</h2>
            <p>If a product you can rent already does most of what you need, rent it. Accounting is the best example: nobody should pay to have that built again. Custom software makes sense when your way of working is the reason customers choose you, or when you pay for several tools and still keep a spreadsheet to hold them together.</p>

            <h2>Questions to ask anyone who quotes you</h2>
            <ul>
                <li>Is the price fixed, and what exactly is included?</li>
                <li>What happens when we ask for something extra?</li>
                <li>When will we see something working?</li>
                <li>Who owns the code and the data?</li>
                <li>What does it cost each year after launch?</li>
                <li>If we part ways, what do we get handed over?</li>
            </ul>
            <p>Our own answers are on the <Link href="/pricing">pricing page</Link>, and you can read more about <Link href="/services/business-systems">the systems we build</Link>. Prices exclude VAT where it applies.</p>
        </Guide>
    );
}
