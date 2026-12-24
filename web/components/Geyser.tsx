"use client";

import { useState, useSyncExternalStore } from "react";
import { readPlate } from "@/lib/geyser";

const day = (d: Date) => d.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
const subscribe = () => () => {};

export default function Geyser() {
    const [text, setText] = useState("03-V-5");
    const [code, setCode] = useState("03-V-5");
    // The answer depends on today's date, so it can't be baked into the static page.
    const live = useSyncExternalStore(subscribe, () => true, () => false);
    const r = live ? readPlate(code) : null;

    const tryCode = (c: string) => { setText(c); setCode(c); };

    return (
        <form className="geyser" onSubmit={(e) => { e.preventDefault(); setCode(text); }}>
            <h3>Geyser warranty check</h3>
            <p className="mt-2.5 mb-6 text-[#dccbc4]">WFH&apos;s plumbers type in the code off a Kwikot serial plate, and it tells them whether to claim or replace. Try it.</p>
            <label htmlFor="plate" className="font-semibold">Serial plate code</label>
            <div className="mt-2 flex gap-2.5">
                <input id="plate" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck={false} />
                <button className="btn">Check</button>
            </div>
            <p className="mt-3">
                Or try{" "}
                {["06-D-5", "11-A-5"].map((c) => (
                    <button key={c} type="button" className="px-1.5 py-2.5 font-semibold underline underline-offset-4" onClick={() => tryCode(c)}>{c}</button>
                ))}
            </p>
            <output htmlFor="plate">
                {r && !r.ok && <><b>Check the plate</b>{r.error}</>}
                {r?.ok && (
                    <>
                        <b className={r.covered ? "good" : undefined}>{r.covered ? "Under warranty. Log a claim." : "Out of warranty. Replace it."}</b>
                        Made in {r.made}, so it&apos;s {r.age} old. The {r.years}-year tank warranty {r.covered ? "runs until" : "ended on"} {day(r.expiry)}.
                        {r.notes.map((n) => <span key={n} className="mt-2 block text-[#dccbc4]">{n}</span>)}
                    </>
                )}
            </output>
        </form>
    );
}
