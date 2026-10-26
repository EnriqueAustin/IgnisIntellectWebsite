import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import { business, bookingHref, whatsappUrl } from "@/data/business";

const linkClass = "hover:text-accent-orange transition-colors";

export default function Footer() {
    return (
        <footer className="bg-background-dark pt-20 pb-28 md:pb-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2" aria-label="Ignis Intellect home">
                            <div className="orange-gradient p-1 rounded-md">
                                <span className="material-symbols-outlined text-white text-sm" aria-hidden="true">local_fire_department</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight font-heading">
                                <span className="text-accent-orange">Ignis</span>
                                <span className="text-white">Intellect</span>
                            </span>
                        </Link>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Websites and AI automation for South African businesses, from Vredenburg on the West Coast
                            and Paarl in the Cape Winelands.
                        </p>
                        {business.socials.instagram && (
                            <div className="flex gap-3">
                                <a
                                    href={business.socials.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Ignis Intellect on Instagram"
                                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-slate-300 hover:text-accent-orange transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.975 1.246 2.242 1.308 3.608.058 1.266.069 1.646.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.974-2.242 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.975-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0 1.838c-3.155 0-3.508.012-4.747.068-.957.044-1.504.207-1.857.344-.466.181-.8.398-1.15.748-.35.35-.567.683-.748 1.15-.137.353-.3.9-.344 1.857C3.012 8.492 3 8.845 3 12s.012 3.508.068 4.747c.044.957.207 1.504.344 1.857.181.466.398.8.748 1.15.35.35.683.567 1.15.748.353.137.9.3 1.857.344 1.239.056 1.592.068 4.747.068s3.508-.012 4.747-.068c.957-.044 1.504-.207 1.857-.344.466-.181.8-.398 1.15-.748.35-.35.567-.683.748-1.15.137-.353.3-.9.344-1.857.056-1.239.068-1.592.068-4.747s-.012-3.508-.068-4.747c-.044-.957-.207-1.504-.344-1.857a3.097 3.097 0 0 0-.748-1.15 3.097 3.097 0 0 0-1.15-.748c-.353-.137-.9-.3-1.857-.344C15.508 4.012 15.155 4 12 4zm0 3.838a4.162 4.162 0 1 1 0 8.324 4.162 4.162 0 0 1 0-8.324zm0 6.862a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4zm5.292-7.038a.972.972 0 1 1-1.944 0 .972.972 0 0 1 1.944 0z" />
                                    </svg>
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Services */}
                    <nav aria-label="Services">
                        <h2 className="text-white font-bold mb-6 text-base">Services</h2>
                        <ul className="space-y-4 text-slate-300 text-sm">
                            {servicesData.map((s) => (
                                <li key={s.slug}>
                                    <Link href={`/services/${s.slug}`} className={linkClass}>{s.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Company */}
                    <nav aria-label="Company">
                        <h2 className="text-white font-bold mb-6 text-base">Company</h2>
                        <ul className="space-y-4 text-slate-300 text-sm">
                            <li><Link href="/about" className={linkClass}>About Us</Link></li>
                            <li><Link href="/portfolio" className={linkClass}>Portfolio</Link></li>
                            <li><Link href="/contact" className={linkClass}>Contact</Link></li>
                            <li><Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link></li>
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div>
                        <h2 className="text-white font-bold mb-6 text-base">Get in Touch</h2>
                        <address className="not-italic text-slate-300 text-sm leading-relaxed space-y-3">
                            <p className="flex items-start gap-2">
                                <span className="material-symbols-outlined text-accent-orange text-base mt-0.5" aria-hidden="true">location_on</span>
                                <span>
                                    {business.locations.map((l) => (
                                        <span key={l.name} className="block">{l.name}, {l.region}</span>
                                    ))}
                                </span>
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-accent-orange text-base" aria-hidden="true">call</span>
                                <a href={`tel:${business.phoneE164}`} className={linkClass}>{business.phoneDisplay}</a>
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-accent-orange text-base" aria-hidden="true">mail</span>
                                <a href={`mailto:${business.email}`} className={linkClass}>{business.email}</a>
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-accent-orange text-base" aria-hidden="true">schedule</span>
                                <span>{business.hours}</span>
                            </p>
                        </address>
                        <div className="flex flex-wrap gap-3 mt-6">
                            <Link href={bookingHref} className="orange-gradient text-white text-sm font-bold px-4 py-2 rounded-lg">
                                Book a call
                            </Link>
                            <a
                                href={whatsappUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/20 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-white/5"
                            >
                                WhatsApp us
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: legal business details (ECT Act s43) */}
                <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between gap-6 text-slate-400 text-sm">
                    <div className="space-y-1">
                        <p>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</p>
                        <p>
                            {[
                                business.registrationNumber && `Reg. no. ${business.registrationNumber}`,
                                business.vatNumber && `VAT no. ${business.vatNumber}`,
                                `${business.locations.map((l) => l.name).join(" & ")}, Western Cape, South Africa`,
                            ]
                                .filter(Boolean)
                                .join(" · ")}
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
