import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
    return (
        <Shell theme="ash" close={false}>
            <section data-theme="ash" className="flex min-h-[80svh] flex-col justify-center px-(--pad) pt-32 pb-20">
                <h1>This page has gone up in smoke.</h1>
                <p className="lede mt-7 mb-8">It may have moved when we rebuilt the site.</p>
                <div className="actions"><Link className="btn" href="/">Go to the home page</Link><Link className="link" href="/work">See the work</Link></div>
            </section>
        </Shell>
    );
}
