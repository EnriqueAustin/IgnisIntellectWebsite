import JsonLd from "@/components/JsonLd";
import Shell from "@/components/Shell";
import { SITE_URL } from "@/data/business";
import { crumbs, ORG } from "@/lib/seo";

type Props = { title: string; description: string; path: string; published: string; intro: string; children: React.ReactNode; after?: React.ReactNode };

export default function Guide({ title, description, path, published, intro, children, after }: Props) {
    const date = new Date(published).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
    return (
        <Shell theme="white">
            <JsonLd
                graph={[
                    crumbs({ name: title, path }),
                    {
                        "@type": "Article",
                        headline: title,
                        description,
                        datePublished: published,
                        url: SITE_URL + path,
                        image: `${SITE_URL}/og.jpg`,
                        author: { "@type": "Person", name: "Enrique Austin", url: `${SITE_URL}/about` },
                        publisher: ORG,
                        inLanguage: "en-ZA",
                    },
                ]}
            />
            <article data-theme="white" className="px-(--pad) pt-(--top) pb-(--gap)">
                <h1 className="max-w-[12em]">{title}</h1>
                <p className="lede mt-8">{intro}</p>
                <p className="soft mt-4">By Enrique Austin, <time dateTime={published}>{date}</time></p>
                <div className="prose mt-(--s-4)">{children}</div>
            </article>
            {after}
        </Shell>
    );
}
