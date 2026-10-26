import { ImageResponse } from "next/og";
import { servicesData } from "@/data/servicesData";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ignis Intellect service";

export function generateStaticParams() {
    return servicesData.map((s) => ({ slug: s.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = servicesData.find((s) => s.slug === slug)!;
    const from = service.pricing.find((t) => t.featured) ?? service.pricing[0];

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 72,
                    background: "linear-gradient(135deg, #0f1923 0%, #001f3d 100%)",
                    color: "white",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>
                    <span style={{ color: "#ff6b00" }}>Ignis</span>
                    <span>Intellect</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 28, color: "#ff6b00", textTransform: "uppercase", letterSpacing: 4 }}>
                        {service.label}
                    </div>
                    <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, marginTop: 12 }}>{service.title}</div>
                    <div style={{ fontSize: 34, color: "#cbd5e1", marginTop: 24 }}>
                        {`From ${from.price}${from.period ?? ""} · West Coast & Cape Winelands`}
                    </div>
                </div>
                <div style={{ display: "flex", height: 8, width: 240, background: "linear-gradient(90deg, #ff6b00, #ff4d00)" }} />
            </div>
        ),
        size,
    );
}
