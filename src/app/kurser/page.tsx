export const revalidate = 86400; // bygg om dagligen så att passerade veckor försvinner

import type { Metadata } from "next";
import { KursGuide } from "@/components/KursGuide";
import { JsonLd } from "@/components/JsonLd";
import { kommande } from "@/data/kurser";
import { GUIDE_REGIONER, type GuideRegion } from "@/lib/region";
import { NAR_VAL, VIKTIGAST_VAL, type Nar, type Urval, type Viktigast } from "@/lib/urval";
import { RESTID_VAL, UTGANGSORTER } from "@/lib/restid";
import { courseLd, breadcrumbLd } from "@/lib/schema";
import { absUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "UGL kursdatum 2027: hitta och boka kursvecka",
  description: "Alla öppna UGL-veckor 2027 med datum, kursgård, handledare och pris. Svara på tre frågor och få tre förslag, eller jämför alla veckor i en lista.",
  alternates: { canonical: "/kurser" },
  openGraph: { title: "UGL kursdatum 2027 | UGL Sverige", description: "Alla öppna UGL-veckor i Sverige på ett ställe.", url: absUrl("/kurser") },
};

type Sp = Promise<Record<string, string | string[] | undefined>>;

export default async function Kurser({ searchParams }: { searchParams: Sp }) {
  const sp = await searchParams;
  const s = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const region = s("region");
  const start: Urval = {
    region: region === "alla" ? "alla" : GUIDE_REGIONER.some((r) => r.id === region) ? (region as GuideRegion) : undefined,
    nar: NAR_VAL.some((n) => n.id === s("nar")) ? (s("nar") as Nar) : undefined,
    viktigast: VIKTIGAST_VAL.some((v) => v.id === s("viktigast")) ? (s("viktigast") as Viktigast) : undefined,
    fran: UTGANGSORTER.some((o) => o.namn === s("fran")) ? s("fran") : undefined,
    restid: RESTID_VAL.some((r) => String(r.min) === s("restid")) ? Number(s("restid")) : undefined,
  };
  const kurser = kommande();
  return (
    <>
      <JsonLd data={courseLd(kurser, absUrl("/kurser"))} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Kursveckor", path: "/kurser" }])} />
      <section className="sek sek--vit" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <span className="eyebrow">Kursveckor 2027</span>
          <h1 className="rubrik" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>Hitta din UGL-vecka</h1>
          <p className="ingress">{kurser.length} öppna veckor på kursgårdar i hela Sverige. Svara på tre frågor om när och varifrån, så visar vi de tre som passar dig bäst.</p>
        </div>
      </section>
      <section className="sek sek--papper" style={{ paddingTop: 40 }}>
        <div className="wrap"><KursGuide kurser={kurser} start={start} /></div>
      </section>
    </>
  );
}
