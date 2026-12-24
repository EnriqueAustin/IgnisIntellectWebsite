export type Theme = "fieldio" | "propertyos" | "char" | "aeroglow";
type File = { src: string; w: number; h: number };
export type Img = File & { alt: string; crop?: File };

const desk = (name: string, alt: string, w = 1600, h = 1000, cropH = 0): Img => ({
    src: `/work/${name}.webp`, w, h, alt,
    crop: cropH ? { src: `/work/${name}-crop.webp`, w: 780, h: cropH } : undefined,
});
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
    before: string;
    feature: { title: string; text: string };
    decisions: { title: string; text: string }[];
    screens: { title: string; text: string; images: Img[] }[];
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
        desk: desk("fieldio-dispatch", "Fieldio dispatch board with unscheduled jobs on the left and each technician's day on a timeline.", 1800, 1125, 796),
        phone: phone("fieldio-job", "Job card on a technician's phone with status, navigation and WhatsApp buttons."),
        before: "Between the phone call and the payment, a job goes from the office to a van, to a customer and back again. Every handover is a chance to lose something.",
        feature: { title: "Follow one job", text: "Eight steps, three people, one record. Tap through it." },
        decisions: [
            { title: "Technicians never see a price", text: "They pick parts and add quantities. What it costs is between the office and the customer." },
            { title: "A half-finished job can't be closed", text: "The checklist and the signature come first, so the office isn't chasing them on Friday." },
            { title: "No signal doesn't lose work", text: "If a job is moved to someone else while the technician is offline, what they'd already done still arrives. The office gets an alert to check it." },
        ],
        screens: [
            {
                title: "The office sees who's where",
                text: "Who's on site, who's on the way, and what's still waiting for someone.",
                images: [desk("fieldio-today", "Fieldio's Today screen showing technicians on site and open emergencies.", 1600, 1000, 642)],
            },
            {
                title: "And who still owes you",
                text: "Every unpaid invoice, sorted by how late it is.",
                images: [desk("fieldio-debtors", "Aged debtors screen listing outstanding invoices by age.", 1600, 1000, 609)],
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
        desk: desk("propertyos-dashboard", "PropertyOS dashboard with booking totals, revenue and recent bookings.", 1600, 1000, 696),
        phone: phone("propertyos-phone", "PropertyOS front desk on a phone, showing arrivals, guests in house and departures."),
        before: "A small guest house takes bookings from Booking.com, Airbnb, the phone and its own site, often with one person at the desk to keep them straight.",
        feature: { title: "Where do your guests come from?", text: "In PropertyOS a booking's colour is its source, so one look at the month answers it. Pick a source to see." },
        decisions: [
            { title: "Phone first", text: "Owners aren't always at the desk. The main buttons sit at the bottom of the screen, where a thumb can reach." },
            { title: "Book from the gap", text: "You see an empty night on the calendar, so that's where you click to fill it. Drag across a few to block them." },
            { title: "The money stays with the booking", text: "Payments, refunds and invoices belong to the stay they came from. There's no second list to keep in step." },
        ],
        screens: [
            {
                title: "Who's here, who's coming, who owes",
                text: "The front desk opens on the three things you need at reception, with each guest's requests and balance beside their name.",
                images: [desk("propertyos-frontdesk", "PropertyOS front desk listing guests in house with their requests and balances.", 1600, 1000, 569)],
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
        line: "A plumbing company moving off paper, one form at a time.",
        intro: "Home inspections came first, then job cards, bakkie stock and vehicle checks. The app is on four teams' phones, and the office gets a signed PDF.",
        phone: phone("wfh-home", "WFH app home screen with buttons for inspections, job cards and bakkie stock."),
        before: "Job cards came back to the office on paper every evening. Each bakkie was unpacked and counted against a paper sheet, and anything that didn't add up had to be explained.",
        feature: { title: "Same questions. No pen.", text: "We kept the form people already knew. Answers became big buttons, so there's almost no typing, and the customer signs on the phone." },
        decisions: [
            { title: "Built for no signal", text: "The phones work offline all day and sync when they're back on the office Wi-Fi. The server sits in the office and isn't open to the internet." },
            { title: "Pick, don't type", text: "Materials come from the office's own list, size first, because that's how plumbers think about them and how the paper sheet was laid out." },
            { title: "Prices stay in the office", text: "They're never sent to a phone, so a lost phone can't give them away." },
            { title: "It still prints like the old card", text: "The office files job cards for invoicing and legal reasons, so the PDF keeps the layout they're used to." },
        ],
        screens: [],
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
        before: "“That scratch wasn't there before.” Every detailer needs an answer to that, and a few loose photos in a camera roll aren't one.",
        feature: { title: "Tap the car", text: "This is the damage map from the app." },
        decisions: [
            { title: "The date is burned into the photo", text: "WhatsApp strips the hidden date out of a picture. So the app prints the job number, date and time onto the image itself." },
            { title: "Signing locks it", text: "Once the customer has signed, that part of the record can't be edited. Not by them, and not by us." },
            { title: "The terms are frozen too", text: "The exact wording the customer agreed to is saved with the job. Changing the terms later never changes an old report." },
            { title: "Nothing to go down", text: "It all runs on the phone, with no server and no monthly cost, so it works in a driveway with no signal." },
        ],
        screens: [
            {
                title: "Photos first, then a signature",
                text: "Every side of the car gets a photo. Then the phone goes to the customer, with the terms in plain language.",
                images: [phone("aeroglow-photos", "Photo checklist for each side of the car."), phone("aeroglow-signoff", "Customer sign-off screen with plain-language terms.")],
            },
            {
                title: "A website with the same attitude",
                text: "The same dark, high-contrast look, with services, prices and booking up front.",
                images: [desk("site-aero", "AeroGlow Detailing website with the headline Your car. Restored.", 1440, 900)],
            },
        ],
        did: ["App design", "iPhone web app", "PDF reports", "Website"],
        stack: "React and TypeScript",
    },
];

export const extras = {
    signature: phone("fieldio-sign", "Fieldio on a technician's phone with the customer's signature on screen."),
    checklist: phone("fieldio-checklist", "Fieldio checklist with three of seven items ticked."),
    calendar: desk("propertyos-calendar", "PropertyOS calendar with every room on its own row and bookings coloured by where they came from.", 1800, 738, 605),
    form: phone("wfh-form", "Water meter section of the WFH inspection with large Yes, No and N/A buttons."),
};

export const sites = [
    { name: "Autolec Assets", note: "Agricultural machinery, built and repaired", image: desk("site-autolec", "Autolec Assets website showing its auto-electrical, mechanical and manufacturing services.", 1440, 900), href: "https://aaaautolec.co.za" },
    { name: "WFH Plumbing", note: "WordPress site for a plumbing company", image: desk("site-wfh", "WFH Plumbing website with an appointment form.", 1440, 900), href: "https://www.wfhplumbing.co.za" },
    { name: "Lens & Tide", note: "Demo site for a coastal photographer", image: desk("site-lens", "Lens & Tide photography website with the headline The art of being present.", 1440, 900), href: "" },
    { name: "Ashby Manor", note: "Demo site for a Sea Point guest house", image: desk("site-ashby", "Ashby Manor guest house website over a view of Sea Point.", 1440, 900), href: "" },
];
