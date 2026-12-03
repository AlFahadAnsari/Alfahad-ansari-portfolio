import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Alfahad Ansari | Full Stack Developer & AI Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "assets/og-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0a09", color: "#f2ede4", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 64px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, color: "#a8a196", letterSpacing: 3 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#d4b27a" }} />
            FULL STACK DEVELOPER / AI &amp; AUTOMATION
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 700, lineHeight: 0.9, letterSpacing: -5 }}>
            <span>ALFAHAD</span>
            <span>ANSARI</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: 26, color: "#a8a196" }}>Websites, ERPs, automation & AI, built end to end.</span>
            <span style={{ display: "flex", alignItems: "baseline", gap: 10, color: "#d4b27a", fontSize: 40, fontWeight: 700 }}>
              322 hrs<span style={{ fontSize: 20, color: "#a8a196", fontWeight: 400 }}>saved every month by my automation</span>
            </span>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 480, height: 630 }}>
          <img src={src} width={480} height={640} style={{ objectFit: "cover", width: 480, height: 630 }} alt="" />
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #0b0a09 0%, rgba(11,10,9,0) 35%)" }} />
        </div>
      </div>
    ),
    size,
  );
}
