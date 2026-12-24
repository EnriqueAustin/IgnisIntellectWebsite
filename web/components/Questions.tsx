export default function Questions({ items, title = "Before you ask" }: { items: readonly (readonly [string, string])[]; title?: string }) {
    return (
        <section className="sec" data-theme="ash">
            <h2>{title}</h2>
            <dl className="mt-(--s-4) grid gap-x-(--col) gap-y-11 md:grid-cols-2">
                {items.map(([q, a]) => (
                    <div key={q}>
                        <dt className="text-lg-step font-bold">{q}</dt>
                        <dd className="mt-2.5 max-w-[36em]">{a}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
