import Image from "next/image";
import type { Img } from "@/data/work";

/** `crop` is a close-up for phones, where a full desktop screen would be too small to read. */
export default function Pic({ img, className, priority }: { img: Img; className?: string; priority?: boolean }) {
    const image = (
        // Eager rather than preloaded: a preload would fetch the desktop file on phones too.
        <Image src={img.src} width={img.w} height={img.h} alt={img.alt} className={className} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
    );
    if (!img.crop) return image;
    return (
        <picture>
            <source media="(max-width: 43.74em)" srcSet={img.crop.src} width={img.crop.w} height={img.crop.h} />
            {image}
        </picture>
    );
}
