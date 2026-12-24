"use client";

import { useEffect, useRef, useState } from "react";

const SOURCES = {
    Direct: ["#2563eb", "#fff"],
    "Booking.com": ["#ff7a1a", "#1c1210"],
    Airbnb: ["#d6124a", "#fff"],
    Expedia: ["#f0b400", "#1c1210"],
    Phone: ["#7c3aed", "#fff"],
} as const;
type Source = keyof typeof SOURCES;

const ROOMS = ["Ocean View 1", "Ocean View 2", "Ocean View 3", "Garden Suite 1", "Garden Suite 2", "Protea Room", "Fynbos Room", "Strelitzia Room", "Family 1", "Family 2"];
const DAYS = Array.from({ length: 21 }, (_, i) => i + 1);
const FIRST_WEEKDAY = 2; // 1 December 2026 is a Tuesday.
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const BOOKINGS: { room: number; guest: string; from: number; to: number; source: Source }[] = [
    { room: 0, guest: "Heinrich V.", from: 18, to: 20, source: "Direct" },
    { room: 1, guest: "Marcus J.", from: 20, to: 21, source: "Airbnb" },
    { room: 2, guest: "David B.", from: 11, to: 14, source: "Phone" },
    { room: 3, guest: "Tom H.", from: 1, to: 7, source: "Booking.com" },
    { room: 3, guest: "Ahmed P.", from: 18, to: 20, source: "Phone" },
    { room: 4, guest: "Emma M.", from: 3, to: 7, source: "Airbnb" },
    { room: 5, guest: "Robert S.", from: 13, to: 17, source: "Expedia" },
    { room: 6, guest: "Priya N.", from: 5, to: 7, source: "Direct" },
    { room: 6, guest: "Rachel G.", from: 19, to: 21, source: "Booking.com" },
    { room: 7, guest: "Fatima A.", from: 16, to: 19, source: "Direct" },
    { room: 8, guest: "James O.", from: 8, to: 10, source: "Direct" },
    { room: 8, guest: "Zanele M.", from: 20, to: 21, source: "Direct" },
    { room: 9, guest: "Lwazi K.", from: 15, to: 17, source: "Direct" },
];

const count = (s: Source) => BOOKINGS.filter((b) => b.source === s).length;

export default function Rooms() {
    const [only, setOnly] = useState<Source | null>("Direct");
    const calendar = useRef<HTMLDivElement>(null);

    // Only a few days fit on a phone, so move to the first booking from the chosen source.
    useEffect(() => {
        const box = calendar.current!;
        const label = box.querySelector<HTMLElement>(".rooms-room")!;
        const stays = [...box.querySelectorAll<HTMLElement>(".rooms-stay:not([data-off])")];
        box.scrollTo({ left: Math.min(...stays.map((s) => s.offsetLeft)) - label.offsetWidth - 12 });
    }, [only]);

    return (
        <div>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show bookings from">
                {(Object.keys(SOURCES) as Source[]).map((s) => (
                    <button key={s} type="button" className="chip" aria-pressed={only === s} onClick={() => setOnly(only === s ? null : s)}>
                        <i style={{ background: SOURCES[s][0] }} />{s}
                    </button>
                ))}
            </div>
            <p className="text-lg-step mt-5 mb-7 font-medium" aria-live="polite">
                {only ? `${count(only)} of ${BOOKINGS.length} bookings ${only === "Direct" ? "came direct" : only === "Phone" ? "came by phone" : `came from ${only}`}.` : `${BOOKINGS.length} bookings in three weeks. Pick a colour to see where they came from.`}
            </p>
            <div className="rooms" ref={calendar} tabIndex={0} role="group" aria-label="Room calendar, 1 to 21 December">
                <div className="rooms-grid">
                    <span className="rooms-room" />
                    {DAYS.map((d) => <span key={d} className="rooms-day"><small>{WEEKDAYS[(d - 1 + FIRST_WEEKDAY) % 7]}</small>{d}</span>)}
                    {ROOMS.map((room, r) => (
                        <div key={room} className="contents">
                            <span className="rooms-room" style={{ gridRow: r + 2, gridColumn: 1 }}>{room}</span>
                            <span className="rooms-line" style={{ gridRow: r + 2 }} />
                            {BOOKINGS.filter((b) => b.room === r).map((b) => (
                                <span
                                    key={b.guest}
                                    className="rooms-stay"
                                    data-off={(only && only !== b.source) || undefined}
                                    style={{ gridRow: r + 2, gridColumn: `${b.from + 1} / ${b.to + 2}`, background: SOURCES[b.source][0], color: SOURCES[b.source][1] }}
                                >
                                    <span>{b.guest}<span className="sr-only">, {b.source}, {b.from} to {b.to} December</span></span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
