import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vad är UGL? Utveckling av grupp och ledare";

export default function Bild() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#F6F3EC", color: "#17191B", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 30, color: "#7A5A2B" }}>Utveckling av grupp och ledare</div>
          <div style={{ fontSize: 128, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>Vad är UGL?</div>
          <div style={{ fontSize: 38, lineHeight: 1.35, maxWidth: 900 }}>Raka svar om syftet, vem kursen passar och det du undrar innan du bokar.</div>
        </div>
        <div style={{ display: "flex", borderTop: "2px solid #17191B", paddingTop: 24, fontSize: 30 }}>UGLSverige.store</div>
      </div>
    ),
    size
  );
}
