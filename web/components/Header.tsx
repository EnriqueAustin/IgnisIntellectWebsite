"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
    const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);

    useEffect(() => {
        const wide = matchMedia("(min-width: 821px)");
        const close = () => menu.current?.close();
        wide.addEventListener("change", close);
        return () => wide.removeEventListener("change", close);
    }, []);

    return (
        <header className="top" data-theme={theme} style={{ background: "none" }}>
            <Link className="brand" href="/">Ignis Intellect</Link>
            <nav aria-label="Main">
                {LINKS.map((l) => (
                    <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                ))}
            </nav>
            <Link className="btn" href="/contact">Start a project</Link>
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
