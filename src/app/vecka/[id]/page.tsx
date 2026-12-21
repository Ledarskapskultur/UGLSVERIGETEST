export const revalidate = 86400;

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Delning } from "@/components/Delning";
import { JsonLd } from "@/components/JsonLd";
import { KURSER, kommande, formatKr, formatPeriod } from "@/data/kurser";
import { courseLd, breadcrumbLd } from "@/lib/schema";
import { absUrl } from "@/lib/site";
import { KursgardBild, KursgardInfo } from "@/components/Kursgard";
import { anlaggningFor } from "@/data/anlaggningar";
import { Trygghet } from "@/components/Trygghet";
import { chefMailto } from "@/lib/chef";
import { KursgardTaggar } from "@/components/Kursgard";
import { SparaKnapp } from "@/components/Sparade";

type P = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return kommande().map((k) => ({ id: k.id }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const k = KURSER.find((x) => x.id === id);
  if (!k) return {};
  const t = `UGL vecka ${k.vecka} ${k.start.slice(0, 4)}, ${k.kursgard}`;
  const d = `UGL, Utveckling av grupp och ledare, ${formatPeriod(k.start, k.slut)} på ${k.kursgard} i ${k.ort}. ${formatKr(k.totalpris)} exkl. moms${k.alltIngar ? ", kost och logi ingår" : ""}.`;
  return { title: t, description: d, alternates: { canonical: `/vecka/${k.id}` }, openGraph: { title: t, description: d, url: absUrl(`/vecka/${k.id}`) } };
}

export default async function Vecka({ params }: P) {
  const { id } = await params;
  const k = KURSER.find((x) => x.id === id);
  if (!k) notFound();
  const fler = kommande().filter((x) => x.kursgard === k.kursgard && x.id !== k.id && x.status === "L").slice(0, 3);
  return (
    <>
      <JsonLd data={courseLd([k], absUrl(`/vecka/${k.id}`))} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Kursveckor", path: "/kurser" }, { name: `Vecka ${k.vecka}, ${k.kursgard}`, path: `/vecka/${k.id}` }])} />
      <section className="sek sek--vit">
        <div className="wrap delad">
          <div>
            <span className="eyebrow">UGL vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
            <h1 className="rubrik" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>UGL på {anlaggningFor(k.kursgard)?.namn ?? k.kursgard}</h1>
            <KursgardTaggar kursgard={k.kursgard} max={3} />
            <p className="ingress" style={{ marginTop: 0 }}>Fem dagar med internat i {k.ort}, 8 till 12 deltagare och två handledare certifierade av Försvarshögskolan.</p>
            <dl className="fakta" style={{ marginTop: 12 }}>
              <dt>Datum</dt><dd>{formatPeriod(k.start, k.slut)}</dd>
              <dt>Kursgård</dt><dd>{k.kursgard}, {k.ort}</dd>
              <dt>Handledare</dt><dd>{k.handledare.length ? k.handledare.join(" och ") : "Meddelas senare"}</dd>
              <dt>Kursavgift</dt><dd>{formatKr(k.kurspris)}</dd>
              <dt>Kost och logi</dt><dd>{k.alltIngar ? "Ingår" : formatKr(k.logipris)}</dd>
              <dt>Totalt</dt><dd><b>{formatKr(k.totalpris)}</b> exkl. moms</dd>
            </dl>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
              {k.status === "L"
                ? <Link href={`/boka?kurs=${encodeURIComponent(k.id)}`} className="knapp knapp--mork">Reservera plats</Link>
                : <Link href={`/kontakt?typ=bevaka&kurs=${encodeURIComponent(k.id)}`} className="knapp knapp--kant">Fullbokad: få besked om en plats blir ledig</Link>}
              <SparaKnapp k={k} />
              <a href={chefMailto(k, absUrl("").replace(/\/$/, ""))} className="knapp knapp--kant">Be din chef om godkännande</a>
            </div>
            {k.status === "L" && <Trygghet />}
            <p><Link href="/kurser" className="textlank">Jämför andra veckor</Link></p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <KursgardBild kursgard={k.kursgard} />
            <KursgardInfo kursgard={k.kursgard} />
          </div>
        </div>
      </section>
      <section className="sek sek--papper">
        <div className="wrap delad">
          <div><span className="eyebrow">Dela</span><h2 className="rubrik">Tipsa någon om veckan</h2><p className="ingress" style={{ marginTop: 0 }}>Skicka till din chef, en kollega eller dela i ditt nätverk.</p></div>
          <Delning path={`/vecka/${k.id}`} plats="veckosida" text={`UGL vecka ${k.vecka} på ${k.kursgard}, ${formatPeriod(k.start, k.slut)}.`} />
        </div>
      </section>
      {fler.length > 0 && (
        <section className="sek sek--vit">
          <div className="wrap">
            <h2 className="rubrik" style={{ marginBottom: 24 }}>Fler veckor på {k.kursgard}</h2>
            <div className="rutnat">
              {fler.map((x) => (
                <Link key={x.id} href={`/vecka/${x.id}`} className="kort">
                  <span className="kort__vecka">Vecka {x.vecka}</span>
                  <span className="kort__namn">{formatPeriod(x.start, x.slut)}</span>
                  <span className="kort__pris"><b>{formatKr(x.totalpris)}</b><span>exkl. moms</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
