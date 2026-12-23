"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { business, whatsappUrl } from "@/data/business";

const ENDPOINT = "https://formsubmit.co/ajax/4ebee7d620a84e1c58de4ee43fa95702";

const PICKS = [
    ["Job cards or forms on paper", "job cards or forms on paper"],
    ["Bookings over WhatsApp", "bookings over WhatsApp"],
    ["Quotes and invoices", "invoicing"],
    ["A spreadsheet that's got out of hand", "a spreadsheet that's got out of hand"],
    ["A website that brings in no work", "a website that brings in no work"],
    ["An idea for a new product", "an idea for a new product"],
] as const;

const BLANK = "Hi Ignis, I'd like to talk about a project.";

const compose = (picks: string[]) => {
    if (!picks.length) return BLANK;
    const list = picks.length > 1 ? `${picks.slice(0, -1).join(", ")} and ${picks.at(-1)}` : picks[0];
    return `Hi Ignis, I need help with ${list}. Can we talk?`;
};

export default function Brief() {
    const [picks, setPicks] = useState<string[]>([]);
    const [typed, setTyped] = useState<string | null>(null);
    const [way, setWay] = useState<"whatsapp" | "email">("whatsapp");
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
    const done = useRef<HTMLHeadingElement>(null);
    const message = typed ?? compose(picks);
    // Boxes ticked after the message was edited by hand still have to reach us.
    const missing = picks.filter((p) => !message.includes(p));
    const outgoing = missing.length ? `${message}\n\nAlso: ${missing.join(", ")}` : message;

    useEffect(() => {
        if (status === "sent") done.current?.focus();
    }, [status]);

    const toggle = (value: string) => setPicks((p) => (p.includes(value) ? p.filter((x) => x !== value) : [...p, value]));

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (way === "whatsapp") {
            window.open(whatsappUrl(outgoing), "_blank", "noopener,noreferrer");
            return;
        }
        const data = new FormData(e.currentTarget);
        if (data.get("_honey")) return;
        setStatus("sending");
        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    name: data.get("name"),
                    email: data.get("email"),
                    message: outgoing,
                    _subject: `Website enquiry from ${data.get("name")}`,
                    _template: "table",
                    _captcha: "false",
                }),
            });
            // FormSubmit answers 200 with success "false" until the form has been activated.
            const result = await res.json().catch(() => null);
            if (!res.ok || String(result?.success) !== "true") throw new Error();
            setStatus("sent");
        } catch {
            setStatus("failed");
        }
    };

    if (status === "sent") {
        return (
            <div role="status">
                <h2 ref={done} tabIndex={-1} className="outline-none">Got it, thank you.</h2>
                <p className="lede mt-5">We&apos;ll reply by email. If it&apos;s urgent, WhatsApp {business.phoneDisplay}.</p>
            </div>
        );
    }

    return (
        <form className="brief split !items-start !gap-y-10" onSubmit={submit}>
            <fieldset>
                <legend className="mb-3 font-bold">Pick what fits</legend>
                {PICKS.map(([label, value]) => (
                    <label key={value}>
                        <input type="checkbox" checked={picks.includes(value)} onChange={() => toggle(value)} />
                        <span className="pick">{label}</span>
                    </label>
                ))}
            </fieldset>
            <div className="grid grid-cols-1 gap-5">
                {business.founderPhoto && (
                    <p className="flex items-center gap-4 font-semibold">
                        <Image src={business.founderPhoto} width={1000} height={1250} alt="" className="size-16 rounded-lg object-cover object-top" />
                        Your message goes straight to Enrique.
                    </p>
                )}
                <div>
                    <label htmlFor="message" className="mb-2.5 block font-bold">Your message</label>
                    <textarea id="message" className="field" rows={5} required value={message} onChange={(e) => setTyped(e.target.value)} />
                </div>
                <fieldset>
                    <legend className="mb-2.5 font-bold">Send it by</legend>
                    <div className="way">
                        {(["whatsapp", "email"] as const).map((w) => (
                            <label key={w}>
                                <input type="radio" name="way" checked={way === w} onChange={() => { setWay(w); setStatus("idle"); }} />
                                <span>{w === "whatsapp" ? "WhatsApp" : "Email"}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
                {way === "email" && (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="mb-2 block font-bold">Your name</label>
                            <input id="name" name="name" className="field" autoComplete="name" required />
                        </div>
                        <div>
                            <label htmlFor="email" className="mb-2 block font-bold">Your email</label>
                            <input id="email" name="email" type="email" className="field" autoComplete="email" required />
                        </div>
                        <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
                    </div>
                )}
                <button className="btn justify-self-start" disabled={status === "sending"}>
                    {way === "whatsapp" ? "Open in WhatsApp" : status === "sending" ? "Sending" : "Send email"}
                </button>
                <p aria-live="polite" className="font-semibold empty:hidden">
                    {status === "failed" && <>That didn&apos;t send. Email <a className="underline" href={`mailto:${business.email}`}>{business.email}</a> or switch to WhatsApp.</>}
                </p>
                <p>We only use your details to reply. See the <Link className="underline" href="/privacy-policy">privacy policy</Link>.</p>
            </div>
        </form>
    );
}
