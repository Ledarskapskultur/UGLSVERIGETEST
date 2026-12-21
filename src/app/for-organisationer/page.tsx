import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/schema";
import { SITE, absUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "UGL för organisationer: boka för flera medarbetare",
  description: "Skicka flera medarbetare på UGL. Vi sprider deltagarna på olika veckor, samlar fakturorna och håller koll på vem som har gått. Eller boka en egen UGL-kurs.",
  alternates: { canonical: "/for-organisationer" },
  openGraph: { url: absUrl("/for-organisationer") },
};

const FRAGOR = [
  { q: "Kan flera från samma organisation gå samma vecka?", a: "Nej. Gruppen ska bestå av främlingar, så vi placerar era deltagare på olika veckor. Vill ni gå tillsammans är en egen kurs rätt väg." },
  { q: "Kan vi få en samlad faktura?", a: "Ja. Ni får fakturor med samma referens, eller en samlad faktura per kvartal om ni hellre vill det." },
  { q: "Hur vet vi vem som har gått?", a: "Ni får en lista över bokade och genomförda veckor per deltagare." },
];

export default function ForOrganisationer() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FRAGOR.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "För organisationer", path: "/for-organisationer" }])} />
      <section className="sek sek--vit">
        <div className="wrap delad">
          <div>
            <span className="eyebrow">För organisationer</span>
            <h1 className="rubrik" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>UGL för flera medarbetare</h1>
            <p className="ingress" style={{ marginTop: 0 }}>Ni säger hur många och ungefär när. Vi föreslår veckor, bokar platserna och håller ordning på fakturorna.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/kontakt?typ=foretag" className="knapp knapp--mork">Berätta vad ni behöver</Link>
              <a href={`tel:${SITE.phoneIntl}`} className="knapp knapp--kant">{SITE.phone}</a>
            </div>
          </div>
          <ul className="trygg trygg--lodrat" style={{ fontSize: 17 }}>
            <li>Deltagarna sprids på olika veckor och kursgårdar</li>
            <li>En kontaktperson för alla bokningar</li>
            <li>Samlad fakturering med er referens</li>
            <li>Översikt över vem som har gått</li>
          </ul>
        </div>
      </section>
      <section className="sek sek--papper">
        <div className="wrap">
          <span className="eyebrow">Två vägar</span>
          <h2 className="rubrik" style={{ marginBottom: 32 }}>Öppna veckor eller egen kurs</h2>
          <div className="rutnat">
            <div className="ruta"><h3>Öppna kursveckor</h3><p>Passar när några medarbetare per år ska gå. Varje deltagare möter främlingar, vilket ger mest uppriktighet.</p><Link href="/kurser" className="textlank">Se kursveckorna</Link></div>
            <div className="ruta"><h3>UGL i egen regi</h3><p>Passar när en hel grupp eller ledningsgrupp ska gå. Ni väljer datum och plats.</p><Link href="/foretag" className="textlank">Om egen kurs</Link></div>
          </div>
        </div>
      </section>
      <section className="sek sek--vit">
        <div className="wrap fragor">
          <h2>Frågor från organisationer</h2>
          <div className="fragor__lista">{FRAGOR.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </div>
      </section>
    </>
  );
}
