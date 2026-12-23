import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vad är UGL? Utveckling av grupp och ledare";

export default async function Bild() {
  const sjon = await readFile(join(process.cwd(), "src/bilder/landvettersjon.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#14181A", color: "#FFFFFF" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${sjon}`} alt="" width={1200} height={852} style={{ position: "absolute", left: 0, top: -120 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, background: "rgba(16, 20, 22, 0.6)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ fontSize: 32 }}>UGLSverige.store</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 156, letterSpacing: -9, lineHeight: 1 }}>Vad är UGL?</div>
            <div style={{ fontSize: 40 }}>Utveckling av grupp och ledare</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
