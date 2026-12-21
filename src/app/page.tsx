export const revalidate = 86400;

import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Delning } from "@/components/Delning";
import { UglBrevet } from "@/components/UglBrevet";
import { FAQ, VECKAN } from "@/data/innehall";
import { kommande, formatKr, formatPeriod, UGL_KURSPRIS } from "@/data/kurser";
import { GUIDE_REGIONER } from "@/lib/region";
import { NAR_VAL } from "@/lib/urval";
import { KursgardBild } from "@/components/Kursgard";
import { anlaggningFor } from "@/data/anlaggningar";
import { courseLd } from "@/lib/schema";
import { SITE, absUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "UGL-kurs 2027: alla öppna kursveckor i Sverige | UGL Sverige" },
  description: "Hitta och boka UGL, Utveckling av grupp och ledare. Öppna kursveckor 2027 på kursgårdar i hela Sverige, med handledare certifierade av Försvarshögskolan.",
  alternates: { canonical: "/" },
  openGraph: { title: "UGL-kurs 2027: alla öppna kursveckor i Sverige", description: "Jämför datum, kursgårdar och priser och boka din UGL-vecka.", url: absUrl("/") },
};

export default function Start() {
  const alla = kommande();
  const narmast = alla.filter((k) => k.status === "L").slice(0, 3);
  const gardar = [...new Map(alla.map((k) => [k.kursgard, k])).values()].slice(0, 4);
  const faq = FAQ.slice(0, 6);
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const webLd = { "@context": "https://schema.org", "@type": "WebSite", "@id": SITE.url + "/#website", name: SITE.name, url: SITE.url, inLanguage: "sv-SE", publisher: { "@id": SITE.url + "/#organization" } };

  return (
    <>
      <JsonLd data={webLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={courseLd(alla.slice(0, 30), absUrl("/kurser"))} />

      <section className="hero2" aria-labelledby="hero-rubrik">
        <div className="wrap hero2__in">
          <span className="eyebrow">UGL · Utveckling av grupp och ledare</span>
          <h1 id="hero-rubrik">Effektivt ledarskap märks i dina beteenden. Inte i dina avsikter.</h1>
          <p className="ingress">Alla öppna UGL-veckor i Sverige på ett ställe. Svara på två frågor så visar vi de veckor som passar dig.</p>
          <form className="sok" action="/kurser" method="get">
            <div className="sok__falt"><label htmlFor="h-var">Var</label>
              <select id="h-var" name="region" defaultValue="alla"><option value="alla">Hela Sverige</option>{GUIDE_REGIONER.map((r) => <option key={r.id} value={r.id}>{r.namn}</option>)}</select></div>
            <div className="sok__falt"><label htmlFor="h-nar">När</label>
              <select id="h-nar" name="nar" defaultValue="vet-ej">{NAR_VAL.map((n) => <option key={n.id} value={n.id}>{n.id === "vet-ej" ? "Alla datum" : n.namn}</option>)}</select></div>
            <button className="knapp knapp--gul" type="submit">Hitta min vecka</button>
          </form>
          <p className="hero2__fakta">{alla.length} kursveckor · {new Set(alla.map((k) => k.kursgard)).size} kursgårdar · kursavgift från {formatKr(UGL_KURSPRIS)} exkl. moms</p>
        </div>
      </section>

      <section className="sek--vit" style={{ paddingBlock: 28 }} aria-label="Därför UGL Sverige">
        <ul className="wrap trygg">
          <li>Handledare certifierade av Försvarshögskolan</li>
          <li>Alla kursgårdar och datum på ett ställe</li>
          <li>Faktura efter bekräftad plats</li>
          <li>Personlig kontakt före kursen</li>
        </ul>
      </section>

      <section className="sek sek--papper" aria-labelledby="narmast">
        <div className="wrap">
          <div className="sek__topp">
            <div><span className="eyebrow">Närmast i tiden</span><h2 id="narmast" className="rubrik">Lediga platser de kommande veckorna</h2></div>
            <Link href="/kurser" className="knapp knapp--kant knapp--sm">Alla kursveckor</Link>
          </div>
          <div className="rutnat">
            {narmast.map((k) => (
              <Link key={k.id} href={`/vecka/${k.id}`} className="kort">
                <span className="kort__vecka">Vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
                <span className="kort__namn">{k.kursgard}</span>
                <span className="kort__ort">{k.ort}</span>
                <span className="kort__pris"><b>{formatKr(k.totalpris)}</b><span>exkl. moms, {k.alltIngar ? "kost och logi ingår" : `varav kost och logi ${formatKr(k.logipris)}`}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sek sek--vit" aria-labelledby="upplagg">
        <div className="wrap">
          <span className="eyebrow">Upplägget</span>
          <h2 id="upplagg" className="rubrik">Fem dagar som förändrar hur du fungerar i grupp</h2>
          <p className="ingress">UGL är Försvarshögskolans kurs i grupputveckling och ledarskap. Den har getts sedan 1981 och är en av Sveriges mest använda ledarskapsutbildningar.</p>
          <div className="rutnat" style={{ marginTop: 32 }}>
            {VECKAN.map((v) => <div key={v.titel} className="ruta"><span className="kort__vecka">{v.n}</span><h3>{v.titel}</h3><p>{v.text}</p></div>)}
          </div>
          <p style={{ marginTop: 24 }}><Link href="/vad-ar-ugl" className="textlank">Läs mer om vad UGL är</Link></p>
        </div>
      </section>

      <section className="sek sek--sand" aria-labelledby="gardar">
        <div className="wrap">
          <span className="eyebrow">Kursgårdarna</span>
          <h2 id="gardar" className="rubrik">Du bor på kursgården hela veckan</h2>
          <p className="ingress">Alla måltider och boende ingår. Välj miljö efter vad som passar dig: skärgård, slott, kust eller skog.</p>
          <div className="rutnat" style={{ marginTop: 32 }}>
            {gardar.map((k) => (
              <div key={k.kursgard} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <KursgardBild kursgard={k.kursgard} />
                <b style={{ fontSize: 20 }}>{anlaggningFor(k.kursgard)?.namn ?? k.kursgard}</b>
                <span className="kort__ort">{k.ort}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sek sek--papper" aria-labelledby="sa-bokar">
        <div className="wrap">
          <span className="eyebrow">Så bokar du</span>
          <h2 id="sa-bokar" className="rubrik" style={{ marginBottom: 32 }}>Tre steg till din plats</h2>
          <ol className="steg">
            <li><span>01</span><b>Hitta din vecka</b><p>Svara på tre frågor eller bläddra bland alla veckor.</p></li>
            <li><span>02</span><b>Stäm av med chefen</b><p>Skicka ett färdigt mejl med datum, pris och länk.</p></li>
            <li><span>03</span><b>Reservera på en minut</b><p>Namn, mejl och mobil. Fakturauppgifterna fyller du i via länken i mejlet.</p></li>
          </ol>
        </div>
      </section>

      <section className="sek sek--vit" aria-labelledby="org">
        <div className="wrap delad" style={{ alignItems: "center" }}>
          <div><span className="eyebrow">För organisationer</span><h2 id="org" className="rubrik">Ska flera medarbetare gå UGL?</h2><p className="ingress" style={{ marginTop: 0 }}>Vi sprider era deltagare på olika veckor, samlar fakturorna och håller koll på vem som har gått.</p></div>
          <div><Link href="/for-organisationer" className="knapp knapp--mork">Boka för flera</Link></div>
        </div>
      </section>

      <section className="sek sek--papper" aria-labelledby="dela">
        <div className="wrap delad" style={{ alignItems: "center" }}>
          <div><span className="eyebrow">Dela</span><h2 id="dela" className="rubrik">Känner du någon som vill gå UGL?</h2><p className="ingress" style={{ marginTop: 0 }}>Dela kursveckorna med en kollega, din chef eller ditt nätverk.</p></div>
          <Delning path="/kurser" plats="startsidan" text="Alla öppna UGL-veckor i Sverige på ett ställe." />
        </div>
      </section>

      <section className="sek sek--sand" aria-labelledby="brevet">
        <div className="wrap delad">
          <div><span className="eyebrow">UGL-brevet</span><h2 id="brevet" className="rubrik">Nya kursveckor direkt i mejlen</h2><p className="ingress" style={{ marginTop: 0 }}>En gång i månaden: kommande veckor där du vill gå och lediga platser som dykt upp.</p></div>
          <div className="vitkort"><UglBrevet id="start-nl" /></div>
        </div>
      </section>

      <section className="sek sek--papper" aria-labelledby="fragor">
        <div className="wrap fragor">
          <h2 id="fragor">Vanliga frågor om UGL</h2>
          <div className="fragor__lista">
            {faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            <p style={{ paddingTop: 18 }}><Link href="/fragor-och-svar" className="textlank">Alla frågor och svar</Link></p>
          </div>
        </div>
      </section>

      <section className="sek sek--mork" aria-labelledby="ring">
        <div className="wrap delad" style={{ alignItems: "center" }}>
          <div><span className="eyebrow">Hellre prata?</span><h2 id="ring" className="rubrik">Vi ringer upp dig</h2><p className="ingress" style={{ marginTop: 0 }}>Lämna ditt nummer så hör vi av oss inom en arbetsdag och hjälper dig välja vecka.</p></div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/kontakt" className="knapp knapp--gul">Bli uppringd</Link>
            <a href={`tel:${SITE.phoneIntl}`} className="knapp knapp--kant">{SITE.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
