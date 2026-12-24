"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsappUrl } from "@/data/business";
import Mark from "./Mark";
import type { ThemeName } from "./Shell";

const LINKS = [
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "Studio" },
];

export default function Header({ theme }: { theme: ThemeName }) {
    const path = usePathname();
    const menu = useRef<HTMLDialogElement>(null);
    const [returned, setReturned] = useState(false);
    const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);

    useEffect(() => {
        const abort = new AbortController();
        matchMedia("(min-width: 43.75em)").addEventListener("change", () => menu.current?.close(), { signal: abort.signal });

        let last = scrollY;
        addEventListener("scroll", () => {
            const y = scrollY;
            const up = y < last;
            // Small movements are ignored so the bar doesn't flicker under a resting thumb.
            if (y <= 0) setReturned(false);
            else if (Math.abs(y - last) < 8) return;
            else setReturned((shown) => up && (shown || y > 120));
            last = y;
        }, { passive: true, signal: abort.signal });
        return () => abort.abort();
    }, []);

    return (
        <header className="top" data-theme={theme} data-returned={returned || undefined}>
            <Link className="brand" href="/" aria-label="Ignis Intellect, home">
                <Mark />
                <span>Ignis Intellect</span>
            </Link>
            <nav aria-label="Main">
                {LINKS.map((l) => (
                    <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                ))}
            </nav>
            <Link className="btn" href="/contact">Start a project</Link>
            <a className="link top-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <button type="button" className="btn menu-btn" onClick={() => menu.current?.showModal()}>Menu</button>
            <dialog ref={menu} className="menu" data-theme={theme} aria-label="Menu">
                <div className="flex justify-end">
                    <button type="button" className="btn" onClick={() => menu.current?.close()}>Close</button>
                </div>
                <nav aria-label="Phone menu" className="mt-auto flex flex-col">
                    {[{ href: "/", label: "Home" }, ...LINKS].map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => menu.current?.close()}>{l.label}</Link>
                    ))}
                    <Link className="btn mt-6" href="/contact" onClick={() => menu.current?.close()}>Start a project</Link>
                </nav>
            </dialog>
        </header>
    );
}
