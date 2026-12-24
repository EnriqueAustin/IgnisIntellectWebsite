import { care, prices, rand } from "./pricing";

const [site, bigSite, first, full] = prices;

export type Service = {
    slug: "business-systems" | "apps" | "websites" | "automation";
    name: string;
    summary: string;
    seo: { title: string; description: string };
    heading: string;
    intro: string;
    why: string;
    parts: [string, string][];
    from: number;
    cost: string;
    questions: [string, string][];
    guide?: { href: string; label: string };
};

export const guides = {
    cost: { href: "/guides/custom-software-cost-south-africa", label: "What custom software costs in South Africa" },
    paper: { href: "/guides/paper-job-cards-to-app", label: "Moving from paper job cards to an app" },
};

export const services: Service[] = [
    {
        slug: "business-systems",
        name: "Business systems",
        summary: "Job cards, inspections, stock, bookings and quotes in one place, instead of notebooks, spreadsheets and WhatsApp groups.",
        seo: {
            title: "Custom business software, Cape Town",
            description: "Custom software for job cards, inspections, stock, bookings and invoices. Designed and built in the Western Cape around how you work, from R80,000.",
        },
        heading: "Custom business software, built around how you work.",
        intro: "We design and build custom software for businesses on the West Coast, in Cape Town and further away. One system for the work that now lives in notebooks, spreadsheets and WhatsApp groups.",
        why: "The same job gets written down three times: on a card, in a spreadsheet and on the invoice. Custom software is worth it when that copying costs you more than the system would.",
        parts: [
            ["Job cards and inspections", "Filled in and signed on a phone, then sent to the office as a finished record. No retyping."],
            ["Stock, vehicles and equipment", "What each team carries, what they used today and what has to be replaced."],
            ["Quotes, invoices and payments", "Built from the job itself, so what was done is what gets billed."],
            ["Bookings and schedules", "Who is where, what is next and where there is still a gap."],
            ["Logins and roles", "People see what they need for their job. Prices can stay in the office."],
            ["Reports and printouts", "The numbers you check each week, and PDFs that still look like the forms you know."],
        ],
        from: first.from,
        cost: `A first version does one job properly and takes ${first.time}. A full system, with several parts working together, starts at ${rand(full.from)} and is planned in stages.`,
        questions: [
            ["Should we buy a ready-made product instead?", "Often, yes. If a product you can rent does most of what you need, it will be cheaper. Custom makes sense when you keep working around the product, or pay for three of them and still use a spreadsheet."],
            ["Can you work with our existing spreadsheets?", "Yes. We usually start from them, because they show how the work is really done. We can bring the data across too."],
            ["Does it need the internet?", "Not always. WFH Plumbing's phones work offline all day and send everything when they're back on the office Wi-Fi."],
            ["What happens after it goes live?", `We host it, update it and fix it. Plan on ${care.systemShare} of the build cost a year. If you'd rather run it yourself, you get a clean handover.`],
        ],
        guide: guides.paper,
    },
    {
        slug: "apps",
        name: "Apps and products",
        summary: "Phone and web apps for your team or your customers, from first sketch to working product.",
        seo: {
            title: "App development, Cape Town and West Coast",
            description: "App development and design for phones and the web, including apps that work without signal. One studio from first sketch to working product, from R80,000.",
        },
        heading: "Apps that work where your people do.",
        intro: "App development and design from one studio. We build phone and web apps for teams on site, for your customers, or for a product you want to sell.",
        why: "Work doesn't always happen at a desk with good Wi-Fi. It happens in roofs, driveways and guest house passages, one-handed, with someone waiting.",
        parts: [
            ["Product design", "Clickable screens early on, so you can try the idea before you pay for all of it."],
            ["Phone apps that work offline", "What people fill in is saved on the phone first and sent when there's signal."],
            ["Web apps and customer portals", "For the office, or for customers who want to book, approve or pay without calling."],
            ["Photos, signatures and PDFs", "Proof of what was done, kept with the job instead of in a camera roll."],
            ["The part you don't see", "Database, logins, hosting and backups, built by the same person who drew the screens."],
        ],
        from: first.from,
        cost: `That covers a first version that does one job from start to finish, in ${first.time}. We build it, people use it, and the next part is planned from what you learn.`,
        questions: [
            ["Does it have to be in the App Store?", "Often not. The WFH Plumbing and AeroGlow apps are installed straight from the browser and still work offline. That saves store fees and approval waits. If your customers will look for you in a store, we plan for that."],
            ["Will it work on both iPhone and Android?", "Yes. A web app runs on both from one build, so you don't pay for the same thing twice."],
            ["Can you design an app that someone else builds?", "Yes. You get the screens, a prototype you can click through and notes for the developers."],
            ["Who owns the app?", "We put ownership in the quote before any work starts. If you ever want to move on, you get a clean handover and documentation."],
        ],
        guide: guides.cost,
    },
    {
        slug: "websites",
        name: "Websites",
        summary: "Quick on a phone, clear about what you do, and easy to enquire from.",
        seo: {
            title: "Web design, Cape Town and West Coast",
            description: "Web design for small businesses in Cape Town and on the West Coast. Custom-built or WordPress, quick on a phone, from R13,000 with a fixed quote.",
        },
        heading: "Web design that gets to the point.",
        intro: "We design and build websites for businesses in Cape Town, on the West Coast and anywhere else. People see what you do, what it costs and how to reach you, without hunting for it.",
        why: "Most people will open your site on a phone, between other things. They want to know if you do the job, if you work in their area, and who to call.",
        parts: [
            ["Design made for your business", "Your work, your words and your photos. We don't start from a bought theme unless you ask for one."],
            ["Built for phones first", "Small files, readable text and buttons a thumb can hit. Then we make it work on a big screen."],
            ["Search basics", "Clear page titles, a page for each service, a sitemap and Google Search Console, so Google can read the site and you can see how it does."],
            ["Google Business setup", "The listing with your hours, photos and reviews that shows up on the map."],
            ["Bookings, shops and calculators", `From ${rand(bigSite.from)}, when the website should take the order, not only the phone number.`],
        ],
        from: site.from,
        cost: `That's a website of up to about eight pages in ${site.time}. With bookings, a shop or a quote calculator it starts at ${rand(bigSite.from)} and takes ${bigSite.time}.`,
        questions: [
            ["WordPress or custom-built?", "WordPress if you want to edit pages yourself every week. Custom-built if the site mostly stays the same and you want it fast with little to maintain. We do both."],
            ["Can you fix up the website we have?", "Yes, if it's in reasonable shape. We'll look at it first and tell you whether fixing or rebuilding is the better use of your money."],
            ["Will we be first on Google?", "Nobody can promise that. We make sure Google can read the site and that each page answers a real question. Reviews, links and time do the rest."],
            ["What does it cost to keep running?", `Website care starts at ${rand(care.websiteFrom)} a month and covers hosting, updates and small changes.`],
        ],
    },
    {
        slug: "automation",
        name: "Automation and AI",
        summary: "Follow-ups, document drafts, sorting enquiries. We add it where it takes work away.",
        seo: {
            title: "Business automation and AI, South Africa",
            description: "Business automation in Cape Town and across South Africa: reminders, document drafts, enquiry sorting and linked tools. AI where it helps, quoted per job.",
        },
        heading: "Automation for the jobs nobody wants.",
        intro: "Business automation takes the small, repeated tasks off people's hands: the reminder, the copied invoice, the same answer typed for the tenth time.",
        why: "We start with the task, not with AI. If a plain rule gets it right every time, we use the plain rule.",
        parts: [
            ["Reminders and follow-ups", "Quotes that went quiet, services that are due, invoices that are late."],
            ["Drafting documents and replies", "A first draft from what's already in the job. A person reads it before it goes out."],
            ["Sorting and answering enquiries", "The simple questions get an answer. The rest reach the right person with the details filled in."],
            ["Connecting the tools you use", "What you enter in one place shows up in the other, so nobody copies it across."],
        ],
        from: 0,
        cost: "Automation is quoted per job, because one reminder and a full enquiry system are very different amounts of work. You get a fixed price before we start.",
        questions: [
            ["Do we need a new system first?", "Not always. If the tools you use can connect to others, we can often work with what you have."],
            ["When is AI the right choice?", "When the input is messy: free text, photos or long emails. When the answer has to be exactly right, like a price or a warranty date, a rule is safer."],
            ["What about our customers' information?", "We decide with you what may leave your systems before we build anything, and keep it to what the task needs."],
            ["What if it gets something wrong?", "Anything that costs money or goes to a customer can wait for a person to approve it. We agree on those points with you."],
        ],
    },
];
