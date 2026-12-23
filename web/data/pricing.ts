/**
 * Starting prices in rand, excluding VAT. Set from the average starting prices South African
 * studios published in December 2026. llms.txt repeats these figures, so change both.
 */
export const prices = [
    {
        name: "Website",
        from: 13000,
        time: "2 to 4 weeks",
        what: "Designed for your business, up to about eight pages, quick on a phone, with an easy way to enquire.",
    },
    {
        name: "Website that does more",
        from: 22000,
        time: "3 to 6 weeks",
        what: "Everything above, plus bookings, a shop or a quote calculator.",
    },
    {
        name: "First version of a system or app",
        from: 80000,
        time: "6 to 12 weeks",
        what: "One job done properly from start to finish: job cards, inspections, bookings or stock. Sign-in, phone and office screens included.",
    },
    {
        name: "Full business system",
        from: 250000,
        time: "Planned in stages",
        what: "Several parts working together, with user roles, reports, payments and links to the tools you already use.",
    },
] as const;

export const care = { websiteFrom: 600, systemShare: "15 to 20%" } as const;

export const rand = (n: number) => `R${n.toLocaleString("en-US").replace(/,/g, "\u00a0")}`;
