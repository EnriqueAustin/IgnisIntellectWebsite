/**
 * Single source of truth for business facts. Fields left as "" are hidden on the site.
 */
export const SITE_URL = "https://ignisintellect.com";

export const business = {
    name: "Ignis Intellect",
    tagline: "Software development and design studio",
    // Trading name until registered company details are confirmed (ECT Act s43).
    legalName: "Ignis Intellect",
    registrationNumber: "",
    vatNumber: "",
    informationOfficer: "Enrique Austin",
    email: "ignisintellect@gmail.com",
    phoneDisplay: "+27 73 859 5637",
    phoneE164: "+27738595637",
    whatsappNumber: "27738595637",
    hours: "Monday to Friday, 08:30 to 17:30 (SAST)",
    place: "West Coast and Cape Town, South Africa",
    /** Path to a photo in public/, about 1000 by 1250. The Studio and Contact pages show it once it's set. */
    founderPhoto: "",
    instagram: "https://www.instagram.com/ignisintellect/",
} as const;

export const whatsappUrl = (message = "Hi Ignis, I'd like to talk about a project.") =>
    `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
