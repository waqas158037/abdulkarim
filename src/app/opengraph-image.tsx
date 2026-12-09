import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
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
          padding: 80,
          background: "radial-gradient(circle at 78% 40%, rgba(255,91,20,0.35), #070707 55%)",
          color: "#f4f2ee",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#a1a1a6" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#ff5b14" }} />
          Software Engineer · 4+ Years Experience
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <span>Engineering Digital</span>
          <span style={{ color: "#ff5b14" }}>Experiences That</span>
          <span>Make an Impact.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
