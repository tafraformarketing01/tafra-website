export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "TAFRA — Marketing & Advertising Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#050505", color: "#fff", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 34, height: 70, background: "#e30613", transform: "skewX(-24deg)" }} />
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2 }}>TAFRA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 86, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
          <span>We don&apos;t just market.</span>
          <span style={{ display: "flex", gap: 24 }}>We create <span style={{ color: "#e30613" }}>impact.</span></span>
        </div>
        <div style={{ fontSize: 26, color: "#a3a3a8" }}>Marketing & Advertising Agency — Egypt & the Arab World</div>
      </div>
    ),
    size,
  );
}
