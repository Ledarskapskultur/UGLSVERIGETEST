import { ImageResponse } from "next/og";
import { KURSER, formatKr, formatPeriod } from "@/data/kurser";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "UGL-kursvecka";

export default async function Bild({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const k = KURSER.find((x) => x.id === id);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#17191B", color: "#D9DBDD", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 26, color: "#C9A56A", letterSpacing: 2 }}>UGL · UTVECKLING AV GRUPP OCH LEDARE</div>
          <div style={{ fontSize: 76, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.05, letterSpacing: -2 }}>{k ? k.kursgard : "Alla UGL-veckor i Sverige"}</div>
          {k && <div style={{ fontSize: 36 }}>{`Vecka ${k.vecka} · ${formatPeriod(k.start, k.slut)} · ${k.ort}`}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #3A3E42", paddingTop: 24, fontSize: 28 }}>
          <span>{k ? `${formatKr(k.totalpris)} exkl. moms` : "uglsverige.store"}</span>
          <span style={{ background: "#F9A900", color: "#17191B", fontWeight: 800, padding: "12px 28px", borderRadius: 999 }}>Se veckan</span>
        </div>
      </div>
    ),
    size
  );
}
