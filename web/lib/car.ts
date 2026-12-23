/** Panel names for a tap on the car drawing, as fractions of a 200 by 400 box. Ported from the AeroGlow app. */
export function zoneAt(fx: number, fy: number): string {
    const x = fx * 200;
    const y = fy * 400;
    const side = x < 100 ? "Left" : "Right";
    const outer = x < 62 || x > 138;
    const edge = x < 42 || x > 158;

    if (edge && y > 74 && y < 126) return `${side} front wheel`;
    if (edge && y > 276 && y < 328) return `${side} rear wheel`;
    if (edge && y > 124 && y < 148) return `${side} mirror`;
    if (y < 56) return y >= 30 && (x < 74 || x > 126) ? `${side} headlight` : "Front bumper";
    if (y < 124) return outer ? `${side} front fender` : "Bonnet";
    if (y < 160) return outer ? `${side} A-pillar` : "Windscreen";
    if (y < 270) return outer ? `${side} ${y < 212 ? "front" : "rear"} door` : "Roof";
    if (y < 306) return outer ? `${side} rear quarter` : "Rear window";
    if (y > 356 && (x < 70 || x > 130)) return `${side} tail light`;
    if (y > 372) return "Rear bumper";
    return outer ? `${side} rear quarter` : "Boot lid";
}

/** A point on each panel, for people adding a mark without a pointer. */
export const PANELS: Record<string, [number, number]> = Object.fromEntries(
    ([[0.5, 0.05], [0.5, 0.22], [0.5, 0.36], [0.5, 0.54], [0.5, 0.72], [0.5, 0.86], [0.26, 0.47], [0.74, 0.47], [0.26, 0.6], [0.74, 0.6], [0.26, 0.24], [0.74, 0.24], [0.26, 0.74], [0.74, 0.74], [0.5, 0.95], [0.3, 0.1], [0.7, 0.1], [0.3, 0.92], [0.7, 0.92], [0.17, 0.34], [0.83, 0.34], [0.17, 0.25], [0.83, 0.25], [0.17, 0.75], [0.83, 0.75]] as [number, number][])
        .map((p) => [zoneAt(...p), p]),
);
