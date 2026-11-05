import { ImageResponse } from "next/og";

export const alt = "Alfahad Ansari | Full Stack Developer & AI Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0a09",
          color: "#f2ede4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#a3a19a", letterSpacing: 3 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#d4b27a" }} />
          FULL STACK DEVELOPER / AI &amp; AUTOMATION ENGINEER
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, fontWeight: 700, lineHeight: 0.9, letterSpacing: -6 }}>
          <span>ALFAHAD</span>
          <span>ANSARI</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26, color: "#a3a19a" }}>
          <span>Building digital products. Engineering intelligent systems.</span>
          <span style={{ display: "flex", alignItems: "baseline", gap: 10, color: "#d4b27a", fontSize: 44, fontWeight: 700 }}>
            322 hrs<span style={{ fontSize: 22, color: "#a3a19a", fontWeight: 400 }}>saved / month</span>
          </span>
        </div>
      </div>
    ),
    size,
  );
}
