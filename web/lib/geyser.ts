/**
 * Reads a Kwikot serial plate code: month made, year letter, warranty years (11-K-5).
 * Ported from the GeyserWarrantyCheck tool WFH uses. The letters skip O and Q and repeat every 24 years.
 */
const LETTERS = "ABCDEFGHIJKLMNPRSTUVWXYZ";
const FIRST_YEAR = 1998;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export type Reading = { ok: false; error: string } | { ok: true; covered: boolean; made: string; age: string; years: number; expiry: Date; notes: string[] };

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

export function readPlate(raw: string, now = new Date()): Reading {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const match = raw.toUpperCase().replace(/\s+/g, "").match(/^(\d{1,2})[-/.]?([A-Z1])[-/.]?(\d{1,2})?$/);
    if (!match) return { ok: false, error: "A Kwikot code is a month, a letter and the warranty years, like 11-K-5." };

    const month = Number(match[1]);
    const letter = match[2] === "1" ? "I" : match[2];
    const years = Number(match[3] ?? 5);
    if (month < 1 || month > 12) return { ok: false, error: `"${match[1]}" isn't a month. The first number is 1 to 12.` };
    if (!LETTERS.includes(letter)) return { ok: false, error: `Kwikot doesn't use "${letter}" for a year. It may be a D, C or G.` };
    if (years < 1 || years > 15) return { ok: false, error: `"${match[3]}" isn't a normal warranty period. It's usually 5.` };

    const notes: string[] = [];
    if (match[2] === "1") notes.push("We read the 1 as the letter I.");
    if (!match[3]) notes.push("No warranty number given, so we assumed 5 years.");

    // The most recent year for this letter that isn't in the future.
    let year = FIRST_YEAR + LETTERS.indexOf(letter);
    while (new Date(year + LETTERS.length, month - 1, 1) <= today) year += LETTERS.length;

    const older = year - LETTERS.length;
    if (older >= FIRST_YEAR) notes.push(`The same letter was used in ${older}. If the geyser looks over 20 years old, it's from then.`);

    const months = (today.getFullYear() - year) * 12 + today.getMonth() - (month - 1);
    const age = [Math.floor(months / 12) && plural(Math.floor(months / 12), "year"), (months % 12 || months < 12) && plural(months % 12, "month")]
        .filter(Boolean)
        .join(" and ");
    // Cover runs to the last day of the month it was made in.
    const expiry = new Date(year + years, month, 0);
    return { ok: true, covered: today <= expiry, made: `${MONTHS[month - 1]} ${year}`, age, years, expiry, notes };
}
