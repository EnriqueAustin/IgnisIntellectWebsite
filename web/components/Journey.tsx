"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const STEPS = [
    { name: "Booked", who: "Office", src: "jobs", text: "The office logs the call, or the customer books online.", alt: "Jobs list on a phone with status filters." },
    { name: "Scheduled", who: "Office", src: "week", text: "Dragged onto a technician's day, it shows up in the week on their phone.", alt: "A technician's week with today's jobs in order." },
    { name: "On the way", who: "Technician", src: "route", text: "Maps, a call or a WhatsApp to the customer, one tap each. The status they tap runs the job clock.", alt: "Today screen with the next job and Navigate, Waze, Call and WhatsApp buttons." },
    { name: "On site", who: "Technician", src: "checklist", text: "The office's checklist is on the job, with what's been done and when.", alt: "Service checklist with three of seven items ticked." },
    { name: "Photos", who: "Technician", src: "photos", text: "Before and after photos stay on the job, not in someone's camera roll.", alt: "Job photos screen with before and after tags." },
    { name: "Parts and labour", who: "Technician", src: "parts", text: "Picked from the price book. The technician sees quantities and never a price.", alt: "Line items showing parts and quantities with no prices." },
    { name: "Signed", who: "Customer", src: "sign", text: "The customer signs on the phone before the job can be marked done.", alt: "Customer signature on the phone." },
    { name: "Invoiced", who: "Office", src: "invoice", text: "A VAT invoice goes out with a pay link.", alt: "Paid tax invoice on a phone." },
];

export default function Journey() {
    const [at, setAt] = useState(0);
    const [used, setUsed] = useState(false);
    const list = useRef<HTMLOListElement>(null);
    const step = STEPS[at];
    const go = (i: number) => {
        setAt(i);
        setUsed(true);
        // On phones the steps are a sideways strip, so bring the chosen one into it.
        const item = list.current?.children[i] as HTMLElement;
        list.current?.scrollTo({ left: item.offsetLeft - list.current.offsetLeft - 20 });
    };
    return (
        <div className="journey" onPointerEnter={() => setUsed(true)} onFocus={() => setUsed(true)}>
            <ol ref={list}>
                {STEPS.map((s, i) => (
                    <li key={s.name}>
                        <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>
                            <span>{s.name}</span>
                            <small>{s.who}</small>
                        </button>
                    </li>
                ))}
            </ol>
            <div className="journey-screen">
                {/* The later screens wait until someone reaches for the steps, so nobody downloads eight to see one. */}
                {STEPS.slice(0, used ? undefined : 2).map((s, i) => (
                    <Image key={s.src} src={`/work/fieldio-${s.src}.webp`} width={700} height={1515} alt={i === at ? s.alt : ""} aria-hidden={i !== at} className="phone" data-on={i === at || undefined} />
                ))}
            </div>
            <div className="journey-text">
                <p className="text-lg-step font-medium" aria-live="polite"><span className="sr-only">{step.name}. </span>{step.text}</p>
                <button type="button" className="btn mt-6" onClick={() => go((at + 1) % STEPS.length)}>
                    {at === STEPS.length - 1 ? "Start again" : `Next: ${STEPS[at + 1].name.toLowerCase()}`}
                </button>
            </div>
        </div>
    );
}
