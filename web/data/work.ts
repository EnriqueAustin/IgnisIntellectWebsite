export type Theme = "fieldio" | "propertyos" | "char" | "aeroglow";
export type Img = { src: string; w: number; h: number; alt: string };

const desk = (name: string, alt: string, w = 1600, h = 1000): Img => ({ src: `/work/${name}.webp`, w, h, alt });
const phone = (name: string, alt: string): Img => ({ src: `/work/${name}.webp`, w: 700, h: 1515, alt });

export type Project = {
    slug: string;
    name: string;
    theme: Theme;
    kind: string;
    line: string;
    intro: string;
    desk?: Img;
    phone: Img;
    parts: { title: string; text: string; images: Img[] }[];
    did: string[];
    stack: string;
    ask?: { label: string; message: string };
    site?: { label: string; href: string };
};

/** Screens use demo companies and sample data. */
export const projects: Project[] = [
    {
        slug: "fieldio",
        name: "Fieldio",
        theme: "fieldio",
        kind: "Our product",
        line: "Job management for South African trades.",
        intro: "Fieldio runs the day for plumbers, electricians and other field teams: book the job, send the right person, get the CoC and the signature on site, then invoice.",
        desk: desk("fieldio-dispatch", "Fieldio dispatch board with unscheduled jobs on the left and each technician's day on a timeline.", 1800, 1125),
        phone: phone("fieldio-sign", "Fieldio on a technician's phone with the customer's signature on screen."),
        parts: [
            {
                title: "The office sees the whole day",
                text: "Who's on site, who's on the way, what's still waiting for someone. Drag a job onto a technician and their phone has it.",
                images: [desk("fieldio-today", "Fieldio's Today screen showing technicians on site, open emergencies and jobs ready to invoice.")],
            },
            {
                title: "The technician sees one clear job",
                text: "Navigate, call or WhatsApp with one tap. Checklists, photos and the plumbing CoC are on the same screen, and technicians never see your prices.",
                images: [
                    phone("fieldio-route", "Technician's daily view with the next job and today's route."),
                    phone("fieldio-job", "Job card with status, navigation and WhatsApp buttons."),
                    phone("fieldio-coc", "Forms on the job, including the PIRB Certificate of Compliance."),
                ],
            },
            {
                title: "The job ends as an invoice",
                text: "Finished work goes into a ready-to-invoice queue. VAT invoices go out with a pay link, and the debtors screen shows who still owes you.",
                images: [desk("fieldio-debtors", "Aged debtors screen listing outstanding invoices by age.")],
            },
        ],
        did: ["Product design", "Web app", "Technician phone app", "Customer portal", "API"],
        stack: "Next.js, Node and PostgreSQL",
        ask: { label: "Ask for a trial", message: "Hi, I'd like to try Fieldio." },
    },
    {
        slug: "propertyos",
        name: "PropertyOS",
        theme: "propertyos",
        kind: "Our product",
        line: "The front desk for guest houses and lodges.",
        intro: "Bookings, rooms, guests and payments in one place, designed for owners who run the front desk from a phone as often as from a computer.",
        desk: desk("propertyos-dashboard", "PropertyOS dashboard with booking totals, revenue and recent bookings."),
        phone: phone("propertyos-phone", "PropertyOS front desk on a phone, showing arrivals, guests in house and departures."),
        parts: [
            {
                title: "Every room on one calendar",
                text: "Bookings are coloured by where they came from, so you can see how many are direct. Click a day to book it, or drag across days to block them.",
                images: [desk("propertyos-calendar", "PropertyOS calendar for December with twelve rooms.", 1800, 738)],
            },
            {
                title: "Who's here, who's coming, who owes",
                text: "The front desk screen opens on the three things you need at reception, with each guest's requests and balance beside their name. Payments and invoices stay with the booking they came from.",
                images: [desk("propertyos-frontdesk", "PropertyOS front desk with six guests in house, their requests and balances.")],
            },
        ],
        did: ["Product design", "Web app", "Booking widget", "API"],
        stack: "Next.js, NestJS and PostgreSQL",
        ask: { label: "Ask for a demo", message: "Hi, I'd like to see PropertyOS." },
    },
    {
        slug: "wfh-plumbing",
        name: "WFH Plumbing",
        theme: "char",
        kind: "Systems and website",
        line: "A plumbing company that swapped its paper for our apps.",
        intro: "WFH's inspections, job cards, bakkie stock and vehicle checks used to live on paper. Now they're on the plumbers' phones, and the office gets a signed PDF.",
        phone: phone("wfh-home", "WFH app home screen with buttons for inspections, job cards and bakkie stock."),
        parts: [
            {
                title: "Made for places with no signal",
                text: "Plumbers work on the phone all day without a connection. When they're back on the office Wi-Fi, everything syncs. The whole system runs on a computer in WFH's own office.",
                images: [
                    phone("wfh-form", "Water meter section of the inspection with large Yes, No and N/A buttons."),
                    phone("wfh-home", "WFH app home screen on a phone."),
                ],
            },
        ],
        did: ["Inspection and job card app", "Office dashboard", "Geyser warranty checker", "WordPress website", "Office server"],
        stack: "React, Node, PostgreSQL and WordPress",
        site: { label: "Visit wfhplumbing.co.za", href: "https://www.wfhplumbing.co.za" },
    },
    {
        slug: "aeroglow",
        name: "AeroGlow",
        theme: "aeroglow",
        kind: "App and website",
        line: "A vehicle check-in that settles arguments before they start.",
        intro: "AeroGlow Detailing is our founder's own business, and it works on other people's cars. The app records the condition of each one before work starts, and the customer signs to it.",
        phone: phone("aeroglow-map", "AeroGlow damage map: a car seen from above with two numbered marks."),
        parts: [
            {
                title: "Tap the car where the damage is",
                text: "Walkaround photos are stamped with the job number, date and time. Scratches and dents are pinned on a drawing of the car. Then the phone goes to the customer to sign.",
                images: [
                    phone("aeroglow-photos", "Photo checklist for each side of the car."),
                    phone("aeroglow-map", "Damage map with two marked scratches."),
                    phone("aeroglow-signoff", "Customer sign-off screen with plain-language terms."),
                ],
            },
            {
                title: "A site with the same attitude",
                text: "The website uses the same dark, high-contrast look as the app, with services, prices and booking up front.",
                images: [desk("site-aero", "AeroGlow Detailing website with the headline Your car. Restored.", 1440, 900)],
            },
        ],
        did: ["App design", "iPhone web app", "PDF reports", "Website"],
        stack: "React and TypeScript",
    },
];

export const sites = [
    { name: "Autolec Assets", note: "Agricultural machinery, built and repaired", image: desk("site-autolec", "Autolec Assets website with a tractor and the headline Agricultural machinery built, repaired and maintained.", 1440, 900), href: "https://aaaautolec.co.za" },
    { name: "WFH Plumbing", note: "WordPress site for a plumbing company", image: desk("site-wfh", "WFH Plumbing website with an appointment form.", 1440, 900), href: "https://www.wfhplumbing.co.za" },
    { name: "Lens & Tide", note: "Demo site for a coastal photographer", image: desk("site-lens", "Lens & Tide photography website with the headline The art of being present.", 1440, 900), href: "" },
    { name: "Ashby Manor", note: "Demo site for a Sea Point guest house", image: desk("site-ashby", "Ashby Manor guest house website over a view of Sea Point.", 1440, 900), href: "" },
];
