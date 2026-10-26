import { cn } from "@/lib/utils";

export type ProjectType = "client" | "product" | "concept";

const LABELS: Record<ProjectType, { text: string; className: string }> = {
    client: { text: "Client Project", className: "bg-accent-orange text-white" },
    product: { text: "Our Product", className: "bg-white text-primary" },
    concept: { text: "Concept / Demo", className: "bg-background-dark/90 text-slate-200 border border-white/20" },
};

/** Honest label for portfolio items: real client work vs our own product vs a concept/demo build. */
export default function ProjectTypeBadge({ type, className }: { type: string; className?: string }) {
    const label = LABELS[type as ProjectType] ?? LABELS.concept;
    return (
        <span className={cn("rounded-lg px-3 py-1 text-xs font-bold shadow-lg", label.className, className)}>
            {label.text}
        </span>
    );
}
