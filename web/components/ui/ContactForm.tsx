"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import { business, whatsappUrl } from "@/data/business";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/4ebee7d620a84e1c58de4ee43fa95702";

type ContactFormProps = {
    /** "full" adds phone + service fields (contact page); "compact" is name/email/message */
    variant?: "full" | "compact";
    /** Identifies where the lead came from in the email subject */
    source: string;
    submitLabel?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY = { name: "", email: "", phone: "", service: "", message: "" };

const inputClass =
    "w-full bg-background-dark/60 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-colors";
const labelClass = "block text-sm font-semibold text-slate-200 mb-2";

export default function ContactForm({ variant = "compact", source, submitLabel = "Send Message" }: ContactFormProps) {
    const id = useId();
    const [form, setForm] = useState(EMPTY);
    const [honeypot, setHoneypot] = useState("");
    const [status, setStatus] = useState<Status>("idle");

    const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (honeypot) return; // bot trap
        setStatus("submitting");

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    ...form,
                    _subject: `New lead (${source}): ${form.service || "General enquiry"} from ${form.name}`,
                    _template: "table",
                    _captcha: "false",
                    _honey: "",
                }),
            });
            if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
            setForm(EMPTY);
            setStatus("success");
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="text-center py-16" role="status">
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-4xl" aria-hidden="true">check_circle</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message received!</h3>
                <p className="text-slate-300 mb-8">We usually reply within one working day.</p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="text-accent-orange font-bold hover:text-white transition-colors"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot — must stay empty */}
            <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="absolute -left-[9999px] w-0 h-0 opacity-0"
                aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor={`${id}-name`} className={labelClass}>Full name</label>
                    <input
                        id={`${id}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={update}
                        className={inputClass}
                        placeholder="Thandi Mokoena"
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-email`} className={labelClass}>Email address</label>
                    <input
                        id={`${id}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={update}
                        className={inputClass}
                        placeholder="you@business.co.za"
                    />
                </div>
            </div>

            {variant === "full" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor={`${id}-phone`} className={labelClass}>
                            Phone / WhatsApp <span className="text-slate-400 font-normal">(optional)</span>
                        </label>
                        <input
                            id={`${id}-phone`}
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={update}
                            className={inputClass}
                            placeholder="+27 82 000 0000"
                        />
                    </div>
                    <div>
                        <label htmlFor={`${id}-service`} className={labelClass}>What do you need?</label>
                        <select
                            id={`${id}-service`}
                            name="service"
                            value={form.service}
                            onChange={update}
                            className={inputClass}
                        >
                            <option value="">Not sure yet</option>
                            {servicesData.map((s) => (
                                <option key={s.slug} value={s.title}>{s.title}</option>
                            ))}
                        </select>
                    </div>
                </div>
            )}

            <div>
                <label htmlFor={`${id}-message`} className={labelClass}>
                    Tell us about your business{variant === "compact" && <span className="text-slate-400 font-normal"> (optional)</span>}
                </label>
                <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={4}
                    required={variant === "full"}
                    value={form.message}
                    onChange={update}
                    className={inputClass}
                    placeholder="What do you do, and what would you like help with?"
                />
            </div>

            <div aria-live="polite">
                {status === "error" && (
                    <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                        Sorry, your message didn&apos;t send. Please try again, or{" "}
                        <a href={whatsappUrl()} className="underline font-bold" target="_blank" rel="noopener noreferrer">
                            WhatsApp us
                        </a>{" "}
                        or email{" "}
                        <a href={`mailto:${business.email}`} className="underline font-bold">{business.email}</a>.
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full orange-gradient text-white font-bold py-4 rounded-lg hover:shadow-[0_0_20px_rgba(255,107,0,0.3)] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {status === "submitting" ? "Sending…" : submitLabel}
            </button>

            <p className="text-xs text-center text-slate-400 leading-relaxed">
                We only use your details to reply to your enquiry. See our{" "}
                <Link href="/privacy-policy" className="underline hover:text-accent-orange">Privacy Policy</Link>{" "}
                for how we handle your information under POPIA.
            </p>
        </form>
    );
}
