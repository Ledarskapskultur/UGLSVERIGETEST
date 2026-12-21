import type { Metadata } from "next";
import Link from "next/link";
import { Komplettera } from "@/components/Komplettera";
import { KursgardBild } from "@/components/Kursgard";
import { KURSER, formatPeriod } from "@/data/kurser";

export const metadata: Metadata = { title: "Bekräfta din bokning", robots: { index: false, follow: false } };

export default async function Sida({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const k = KURSER.find((x) => x.id === sp.kurs);
  const epost = typeof sp.epost === "string" ? sp.epost : "";
  return (
    <section className="sek sek--papper">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {!k ? (
          <div className="vitkort"><p>Länken verkar inte stämma. Ring oss eller välj veckan igen.</p><Link href="/kurser" className="knapp knapp--mork" style={{ alignSelf: "flex-start" }}>Till kursveckorna</Link></div>
        ) : (
          <>
            <div><span className="eyebrow">Sista steget</span><h1 className="rubrik">Bekräfta din plats</h1><p className="ingress">Vecka {k.vecka}, {formatPeriod(k.start, k.slut)} på {k.kursgard}. Fyll i fakturauppgifterna så är platsen bokad.</p></div>
            <div className="bok">
              <div className="bok__main"><Komplettera k={k} epost={epost} /></div>
              <aside className="bok__sida"><KursgardBild kursgard={k.kursgard} hojd={180} /><b>{k.kursgard}</b><span className="kort__ort">{k.ort}</span></aside>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
