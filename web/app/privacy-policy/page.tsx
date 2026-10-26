import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { business, SITE_URL } from "@/data/business";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Ignis Intellect collects, uses and protects your personal information under South Africa's POPIA.",
    alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

const LAST_UPDATED = "26 October 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">{children}</div>
        </section>
    );
}

export default function PrivacyPolicy() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main" className="flex-grow pt-32 pb-24">
                <article className="max-w-3xl mx-auto px-6 space-y-12">
                    <header className="space-y-4">
                        <p className="text-accent-orange font-bold tracking-widest uppercase text-sm">Legal</p>
                        <h1 className="text-4xl md:text-5xl font-black text-white">Privacy Policy</h1>
                        <p className="text-slate-400">Last updated: {LAST_UPDATED}</p>
                        <p className="text-slate-300 leading-relaxed">
                            {business.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains
                            what personal information we collect through {SITE_URL.replace("https://", "")}, why we collect it,
                            and your rights under the Protection of Personal Information Act 4 of 2013 (POPIA).
                        </p>
                    </header>

                    <Section title="1. Who we are">
                        <p>
                            {business.legalName}
                            {business.registrationNumber && <> (registration number {business.registrationNumber})</>} is the
                            responsible party for personal information collected on this website. We operate from{" "}
                            {business.locations.map((l) => l.name).join(" and ")}, Western Cape, South Africa.
                        </p>
                        <p>
                            Information Officer: <strong className="text-white">{business.informationOfficer}</strong>
                            <br />
                            Email: <a href={`mailto:${business.email}`} className="text-accent-orange hover:underline">{business.email}</a>
                            <br />
                            Phone: <a href={`tel:${business.phoneE164}`} className="text-accent-orange hover:underline">{business.phoneDisplay}</a>
                        </p>
                    </Section>

                    <Section title="2. What we collect">
                        <p>We only collect information you choose to give us:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-white">Contact forms:</strong> your name, email address, and optionally your phone number, the service you&apos;re interested in, and your message.</li>
                            <li><strong className="text-white">WhatsApp, email or phone:</strong> whatever you send us when you contact us directly.</li>
                        </ul>
                        <p>
                            We do not use advertising or analytics tracking cookies. Our hosting provider may keep standard
                            server logs (such as IP address and browser type) for security and to keep the site running.
                        </p>
                    </Section>

                    <Section title="3. Why we use it">
                        <ul className="list-disc pl-6 space-y-2">
                            <li>To reply to your enquiry and give you a quote.</li>
                            <li>To deliver and support services you&apos;ve asked us for.</li>
                            <li>To meet our legal and accounting obligations.</li>
                        </ul>
                        <p>
                            We will not sell your information, and we will not send you marketing messages unless you have
                            explicitly agreed to receive them. You can opt out at any time.
                        </p>
                    </Section>

                    <Section title="4. Who we share it with">
                        <p>We use a small number of trusted service providers (operators) to run this website:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-white">FormSubmit</strong> (formsubmit.co) delivers contact-form messages to our inbox.</li>
                            <li><strong className="text-white">Netlify</strong> hosts this website.</li>
                            <li><strong className="text-white">Google</strong> provides our email (Gmail) and the icon font used on this site.</li>
                            <li><strong className="text-white">CARTO / OpenStreetMap</strong> provide the map tiles on our contact page.</li>
                            <li><strong className="text-white">WhatsApp (Meta)</strong>, only if you choose to message us on WhatsApp.</li>
                        </ul>
                        <p>
                            Some of these providers store or process information outside South Africa. When this happens, we
                            rely on providers that are bound by data-protection laws or agreements offering protection
                            substantially similar to POPIA, as required by section 72 of POPIA.
                        </p>
                    </Section>

                    <Section title="5. How long we keep it">
                        <p>
                            We keep enquiry information for as long as needed to respond and, if you become a client, for the
                            duration of our relationship plus any period required by law (for example, tax records). Enquiries
                            that don&apos;t lead to work are deleted within 24 months.
                        </p>
                    </Section>

                    <Section title="6. How we protect it">
                        <p>
                            We use reasonable technical and organisational measures, including encrypted (HTTPS) connections
                            and access-controlled accounts, to keep your information safe.
                        </p>
                    </Section>

                    <Section title="7. Your rights">
                        <p>Under POPIA you have the right to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>ask what personal information we hold about you and request a copy;</li>
                            <li>ask us to correct or delete your information;</li>
                            <li>object to us processing your information, including for direct marketing;</li>
                            <li>withdraw any consent you&apos;ve given; and</li>
                            <li>
                                lodge a complaint with the Information Regulator (South Africa) at{" "}
                                <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" className="text-accent-orange hover:underline">
                                    inforegulator.org.za
                                </a>.
                            </li>
                        </ul>
                        <p>
                            To exercise any of these rights, email our Information Officer at{" "}
                            <a href={`mailto:${business.email}`} className="text-accent-orange hover:underline">{business.email}</a>.
                        </p>
                    </Section>

                    <Section title="8. Changes to this policy">
                        <p>
                            We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top shows
                            when it was last changed.
                        </p>
                    </Section>
                </article>
            </main>
            <Footer />
        </div>
    );
}
