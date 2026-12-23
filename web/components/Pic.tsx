import Image from "next/image";
import type { Img } from "@/data/work";

export default function Pic({ img, className, priority }: { img: Img; className?: string; priority?: boolean }) {
    return <Image src={img.src} width={img.w} height={img.h} alt={img.alt} className={className} priority={priority} />;
}
