/**
 * Single source of truth for business facts shown across the site
 * (contact details, legal info, stats, hours, locations).
 *
 * Fields left as "" are hidden on the site until filled in.
 */

export const SITE_URL = "https://ignisintellect.com";

export const business = {
    name: "Ignis Intellect",

    // --- Legal (ECT Act s43 / POPIA) ---
    // e.g. "Ignis Intellect (Pty) Ltd" — leave as trading name until registered details are confirmed
    legalName: "Ignis Intellect",
    // CIPC registration number, e.g. "2024/123456/07"
    registrationNumber: "",
    // VAT number if VAT-registered
    vatNumber: "",
    // POPIA Information Officer
    informationOfficer: "Enrique Austin",

    // --- Contact ---
    // Switch to a domain address (e.g. hello@ignisintellect.com) once the mailbox exists
    email: "ignisintellect@gmail.com",
    phoneDisplay: "+27 73 859 5637",
    phoneE164: "+27738595637",
    whatsappNumber: "27738595637",
    hours: "Mon – Fri, 08:30 – 17:30 (SAST)",
    // Cal.com / Calendly link for "Book a call". Empty → buttons fall back to /contact
    bookingUrl: "",

    // --- Locations ---
    locations: [
        {
            name: "Vredenburg",
            region: "West Coast",
            description: "Saldanha Bay district, Western Cape",
            lat: -33.0167,
            lng: 17.9925,
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vredenburg+Western+Cape",
        },
        {
            name: "Paarl",
            region: "Cape Winelands",
            description: "Cape Winelands, Western Cape",
            lat: -33.7342,
            lng: 18.9626,
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paarl+Western+Cape",
        },
    ],

    // --- Social / profiles (empty = hidden) ---
    socials: {
        instagram: "https://www.instagram.com/ignisintellect/",
        linkedin: "",
        googleBusiness: "",
    },

    // --- Stats: keep these true and consistent everywhere ---
    stats: {
        yearsExperience: "3+",
        projectsDelivered: "15+",
        responseTime: "<24h",
    },

    pricingNote: "All prices in South African Rand (ZAR), excluding VAT where applicable.",
} as const;

export const bookingHref = business.bookingUrl || "/contact";

export const whatsappUrl = (message = "Hi! I'd like to get a quote.") =>
    `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const sameAs = Object.values(business.socials).filter(Boolean);
