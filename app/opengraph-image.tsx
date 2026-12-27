import { ImageResponse } from "next/og";

// Social preview card shown when the site is shared on WhatsApp, LinkedIn, X, etc.
export const alt = "CafeSites — websites for cafés";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#2b1912",
        color: "#f6efe3",
      }}
    >
      <div style={{ fontSize: 44, color: "#ff783e", marginBottom: 24 }}>CafeSites</div>
      <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>Websites for coffee people.</div>
      <div style={{ fontSize: 34, color: "#b3a496", marginTop: 32 }}>
        Websites for cafés, bakeries and coffee roasters
      </div>
    </div>,
    size,
  );
}
