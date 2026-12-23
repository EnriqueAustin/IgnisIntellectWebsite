import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { business, SITE_URL } from "@/data/business";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Ignis Intellect collects, uses and protects your personal information under South Africa's POPIA.",
    alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

const LAST_UPDATED = "23 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <h2>{title}</h2>
            {children}
        </section>
    );
}

export default function PrivacyPolicy() {
    return (
        <Shell theme="white" close={false}>
            <article data-theme="white" className="px-(--pad) pt-[clamp(130px,15vw,210px)] pb-(--gap)">
                <h1>Privacy policy</h1>
                <div className="prose mt-10">
                        <p>Last updated: {LAST_UPDATED}</p>
                        <p>
                            {business.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains
                            what personal information we collect through {SITE_URL.replace("https://", "")}, why we collect it,
                            and your rights under the Protection of Personal Information Act 4 of 2013 (POPIA).
                        </p>
                    

                    <Section title="1. Who we are">
                        <p>
                            {business.legalName}
                            {business.registrationNumber && <> (registration number {business.registrationNumber})</>} is the
                            responsible party for personal information collected on this website. We operate from the Western Cape, South Africa.
                        </p>
                        <p>
                            Information Officer: <strong>{business.informationOfficer}</strong>
                            <br />
                            Email: <a href={`mailto:${business.email}`}>{business.email}</a>
                            <br />
                            Phone: <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
                        </p>
                    </Section>

                    <Section title="2. What we collect">
                        <p>We only collect information you choose to give us:</p>
                        <ul>
                            <li><strong>Contact forms:</strong> your name, email address and your message.</li>
                            <li><strong>WhatsApp, email or phone:</strong> whatever you send us when you contact us directly.</li>
                        </ul>
                        <p>
                            We do not use advertising or analytics tracking cookies. Our hosting provider may keep standard
                            server logs (such as IP address and browser type) for security and to keep the site running.
                        </p>
                    </Section>

                    <Section title="3. Why we use it">
                        <ul>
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
                        <ul>
                            <li><strong>FormSubmit</strong> (formsubmit.co) delivers contact-form messages to our inbox.</li>
                            <li><strong>Netlify</strong> hosts this website.</li>
                            <li><strong>Google</strong> provides our email (Gmail).</li>
                            <li><strong>WhatsApp (Meta)</strong>, only if you choose to message us on WhatsApp.</li>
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
                        <ul>
                            <li>ask what personal information we hold about you and request a copy;</li>
                            <li>ask us to correct or delete your information;</li>
                            <li>object to us processing your information, including for direct marketing;</li>
                            <li>withdraw any consent you&apos;ve given; and</li>
                            <li>
                                lodge a complaint with the Information Regulator (South Africa) at{" "}
                                <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
                                    inforegulator.org.za
                                </a>.
                            </li>
                        </ul>
                        <p>
                            To exercise any of these rights, email our Information Officer at{" "}
                            <a href={`mailto:${business.email}`}>{business.email}</a>.
                        </p>
                    </Section>

                    <Section title="8. Changes to this policy">
                        <p>
                            We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top shows
                            when it was last changed.
                        </p>
                    </Section>
                </div>
            </article>
        </Shell>
    );
}
