import Link from "next/link";
import { services } from "@/data/services";

export default function ServiceLinks({ except }: { except?: string }) {
    return (
        <dl className="lines mt-(--s-3)">
            {services.filter((s) => s.slug !== except).map((s) => (
                <div key={s.slug}>
                    <dt><Link className="big" href={`/services/${s.slug}`}>{s.name}</Link></dt>
                    <dd>{s.summary}</dd>
                </div>
            ))}
        </dl>
    );
}
