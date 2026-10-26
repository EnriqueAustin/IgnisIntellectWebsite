import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    eyebrow: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    align?: "left" | "center";
    className?: string;
};

/** Small orange eyebrow label + section title (h2). */
export default function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
    return (
        <div className={cn(align === "center" && "text-center mx-auto", "max-w-3xl", className)}>
            <p className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-3">{eyebrow}</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">{title}</h2>
            {description && <p className="text-slate-300 text-lg leading-relaxed mt-5">{description}</p>}
        </div>
    );
}
