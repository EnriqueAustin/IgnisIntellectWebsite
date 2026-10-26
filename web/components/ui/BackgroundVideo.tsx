"use client";

import { useSyncExternalStore } from "react";

type BackgroundVideoProps = {
    src: string;
    /**
     * Poster base path without extension, e.g. "/videos/posters/Mesh".
     * Expects `${poster}.webp` (desktop) and `${poster}-mobile.webp` (≤ 800px wide).
     */
    poster: string;
    className?: string;
    autoPlay?: boolean;
};

const MOBILE_BREAKPOINT = 768;

/**
 * Video only plays on desktop-sized screens with a decent connection and no
 * reduced-motion preference. Phones always get the lightweight still poster
 * (mobile data is expensive).
 */
function canPlayVideo() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const saveData = conn?.saveData === true;
    const slow = ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? "");
    return !reducedMotion && !saveData && !slow && window.innerWidth >= MOBILE_BREAKPOINT;
}

// Decided once on load; resizing doesn't need to start/stop a decorative video
const subscribe = () => () => {};

export default function BackgroundVideo({
    src,
    poster,
    className = "absolute inset-0 w-full h-full object-cover z-0",
    autoPlay = false,
}: BackgroundVideoProps) {
    const shouldPlay = useSyncExternalStore(subscribe, canPlayVideo, () => false) && autoPlay;

    if (!shouldPlay) {
        return (
            <picture>
                <source media={`(max-width: ${MOBILE_BREAKPOINT - 1}px)`} srcSet={`${poster}-mobile.webp`} />
                <img
                    src={`${poster}.webp`}
                    alt=""
                    aria-hidden="true"
                    className={className}
                    fetchPriority="high"
                />
            </picture>
        );
    }

    return (
        <video
            className={className}
            src={src}
            poster={`${poster}.webp`}
            preload="metadata"
            aria-hidden="true"
            autoPlay
            loop
            muted
            playsInline
        />
    );
}
