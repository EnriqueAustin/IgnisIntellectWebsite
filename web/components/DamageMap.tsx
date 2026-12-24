"use client";

import { useRef, useState, type ReactNode } from "react";
import { PANELS, zoneAt } from "@/lib/car";

const TYPES = ["Scratch", "Dent", "Stone chip", "Crack"];
type Pin = { id: number; x: number; y: number; type: string };
const START: Pin[] = [{ id: 1, x: 0.27, y: 0.5, type: "Scratch" }, { id: 2, x: 0.62, y: 0.2, type: "Stone chip" }];

export default function DamageMap({ children }: { children: ReactNode }) {
    const [pins, setPins] = useState(START);
    const [picked, setPicked] = useState(1);
    const [panel, setPanel] = useState(Object.keys(PANELS)[0]);
    const select = useRef<HTMLSelectElement>(null);
    const pin = pins.find((p) => p.id === picked);

    const add = (x: number, y: number) => {
        const id = Math.max(0, ...pins.map((p) => p.id)) + 1;
        setPins([...pins, { id, x, y, type: "Scratch" }]);
        setPicked(id);
    };

    const remove = () => {
        const left = pins.filter((p) => p !== pin);
        setPins(left);
        setPicked(left.at(-1)?.id ?? 0);
        // The Remove button goes away with the last mark, so keep keyboard focus nearby.
        if (!left.length) select.current?.focus();
    };

    return (
        <div className="damage">
            <div>{children}</div>
            <div
                className="damage-car"
                onClick={(e) => {
                    const box = e.currentTarget.getBoundingClientRect();
                    add((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
                }}
            >
                <svg viewBox="0 0 200 400" fill="none" stroke="#5fc8ff" strokeWidth="1.5" aria-hidden="true">
                    <path fill="#1c2a3d" stroke="none" d="M28 83a5 5 0 0 1 5-5h7v44h-7a5 5 0 0 1-5-5ZM172 83a5 5 0 0 0-5-5h-7v44h7a5 5 0 0 0 5-5ZM28 285a5 5 0 0 1 5-5h7v44h-7a5 5 0 0 1-5-5ZM172 285a5 5 0 0 0-5-5h-7v44h7a5 5 0 0 0 5-5Z" />
                    <path fill="rgb(51 181 255 / .07)" strokeWidth="2.2" d="M60 28Q100 14 140 28C156 34 160 50 160 70L162 330C162 360 152 376 140 380Q100 390 60 380C48 376 38 360 38 330L40 70C40 50 44 34 60 28Z" />
                    <path fill="rgb(95 200 255 / .18)" d="M56 128Q100 112 144 128L136 160Q100 152 64 160ZM64 270Q100 278 136 270L142 302Q100 312 58 302ZM50 34L72 26L70 36L48 44ZM150 34L128 26L130 36L152 44Z" />
                    <rect x="64" y="160" width="72" height="110" rx="10" />
                    <path strokeDasharray="3 3" d="M40 160H64M136 160H161M40 212H64M136 212H161M40 270H64M136 270H161" />
                    <path d="M60 50Q100 40 140 50M58 360Q100 368 142 360M40 132L28 128V142L40 144ZM160 132L172 128V142L160 144Z" />
                    <path fill="#ff4d5e" fillOpacity=".6" stroke="none" d="M46 368L66 378L64 370L44 362ZM154 368L134 378L136 370L156 362Z" />
                </svg>
                {pins.map((p, i) => (
                    <button
                        key={p.id}
                        type="button"
                        className="pin"
                        style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
                        aria-pressed={p.id === picked}
                        aria-label={`Mark ${i + 1}: ${p.type}, ${zoneAt(p.x, p.y)}`}
                        onClick={(e) => { e.stopPropagation(); setPicked(p.id); }}
                    >
                        <span>{i + 1}</span>
                    </button>
                ))}
            </div>
            <div>
                <div aria-live="polite" className="min-h-[4.5rem]">
                    <p className="text-lg-step font-bold">{pin ? `${pin.type}, ${zoneAt(pin.x, pin.y).toLowerCase()}` : "Tap the car to mark damage"}</p>
                    <p className="soft">{pin ? `Mark ${pins.indexOf(pin) + 1} of ${pins.length}. Tap anywhere on the car to add another.` : "The app names the panel for you."}</p>
                </div>
                {pin && (
                    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Type of damage">
                        {TYPES.map((t) => (
                            <button key={t} type="button" className="chip" aria-pressed={pin.type === t} onClick={() => setPins(pins.map((p) => (p === pin ? { ...p, type: t } : p)))}>{t}</button>
                        ))}
                        <button type="button" className="chip" onClick={remove}>Remove</button>
                    </div>
                )}
                <label className="mt-6 block font-semibold" htmlFor="panel">Or pick a panel</label>
                <div className="mt-2 flex flex-wrap gap-2">
                    <select id="panel" ref={select} className="field !w-auto" value={panel} onChange={(e) => setPanel(e.target.value)}>
                        {Object.keys(PANELS).map((z) => <option key={z}>{z}</option>)}
                    </select>
                    <button type="button" className="btn" onClick={() => add(...PANELS[panel])}>Add mark</button>
                </div>
            </div>
        </div>
    );
}
