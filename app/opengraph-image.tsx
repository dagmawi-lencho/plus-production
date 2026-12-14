import { ImageResponse } from "next/og";

export const alt = "PLUS PRODUCTION — We Create Stories That Build Brands.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#080808",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#D6FF3F" }}>
          ADDIS ABABA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 800, letterSpacing: -4, lineHeight: 0.86 }}>
            PLUS
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 14, marginTop: 16 }}>
            PRODUCTION
          </div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 28, color: "#A0A0A0" }}>
            We Create Stories That Build Brands.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
