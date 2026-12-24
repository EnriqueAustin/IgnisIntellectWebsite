import Image from "next/image";

export default function PaperToApp() {
    return (
        <figure>
            <div className="swap">
                <Image src="/work/paper.webp" width={1000} height={1387} alt="The paper home inspection list, filled in by hand." />
                <Image className="phone" src="/work/wfh-form.webp" width={700} height={1515} alt="The same water meter questions in the app, with Yes, No and N/A buttons." />
            </div>
            <figcaption className="sample">The paper is redrawn with sample answers.</figcaption>
        </figure>
    );
}
