"use client";
import Link from "next/link";
import { useState } from "react";
import type { Kurs } from "@/data/kurser";
import { formatKr, formatPeriod } from "@/data/kurser";
import { Delning } from "./Delning";
import { KursgardBild, KursgardInfo } from "./Kursgard";

const STEG = ["Deltagare", "Fakturering", "Klart"];

export function BokaFlode({ k }: { k: Kurs }) {
  const [steg, setSteg] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [skickar, setSkickar] = useState(false);
  const [fel, setFel] = useState(false);

  function spara(e: React.FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const ny = { ...data };
    fd.forEach((v, key) => { ny[key] = String(v); });
    setData(ny);
    return ny;
  }

  async function skicka(d: Record<string, string>) {
    setSkickar(true); setFel(false);
    try {
      const sp = new URLSearchParams(window.location.search);
      const r = await fetch("/api/kontakt", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, typ: "boka", kurs: k.id, vecka: String(k.vecka), kursgard: k.kursgard, period: formatPeriod(k.start, k.slut), pris: String(k.totalpris), utm_source: sp.get("utm_source") ?? "", utm_campaign: sp.get("utm_campaign") ?? "" }),
      });
      if (!r.ok) throw new Error();
      setSteg(2);
    } catch { setFel(true); } finally { setSkickar(false); }
  }

  return (
    <div className="bok">
      <div className="bok__main">
        <ol className="stegrad" aria-label="Steg i bokningen">
          {STEG.map((s, i) => (
            <li key={s} className={i === steg ? "is-nu" : i < steg ? "is-klar" : ""} aria-current={i === steg ? "step" : undefined}><i>{i < steg ? "✓" : i + 1}</i>{s}</li>
          ))}
        </ol>

        {steg === 0 && (
          <form className="vitkort" onSubmit={(e) => { e.preventDefault(); spara(e); setSteg(1); }}>
            <h2 style={{ fontSize: 30 }}>Vem ska gå kursen?</h2>
            <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="nl__rad">
              <div className="falt"><label htmlFor="b-namn">För- och efternamn</label><input id="b-namn" name="namn" required autoComplete="name" defaultValue={data.namn} /></div>
              <div className="falt"><label htmlFor="b-roll">Roll</label><input id="b-roll" name="roll" autoComplete="organization-title" defaultValue={data.roll} /></div>
            </div>
            <div className="nl__rad">
              <div className="falt"><label htmlFor="b-epost">Mejladress</label><input id="b-epost" type="email" name="epost" required autoComplete="email" defaultValue={data.epost} /></div>
              <div className="falt"><label htmlFor="b-tel">Mobilnummer</label><input id="b-tel" type="tel" name="telefon" required autoComplete="tel" defaultValue={data.telefon} /></div>
            </div>
            <div className="falt"><label htmlFor="b-kost">Kost eller allergier (valfritt)</label><input id="b-kost" name="kost" defaultValue={data.kost} /></div>
            <button className="knapp knapp--mork" type="submit">Fortsätt till fakturering</button>
          </form>
        )}

        {steg === 1 && (
          <form className="vitkort" onSubmit={(e) => { e.preventDefault(); const d = spara(e); skicka(d); }}>
            <h2 style={{ fontSize: 30 }}>Vem betalar?</h2>
            <p className="info">Vet du inte alla uppgifter än? Fyll i det du vet. Vi kompletterar innan fakturan går ut.</p>
            <div className="nl__rad">
              <div className="falt"><label htmlFor="f-org">Organisation</label><input id="f-org" name="organisation" autoComplete="organization" defaultValue={data.organisation} /></div>
              <div className="falt"><label htmlFor="f-orgnr">Organisationsnummer</label><input id="f-orgnr" name="orgnr" defaultValue={data.orgnr} /></div>
            </div>
            <div className="nl__rad">
              <div className="falt"><label htmlFor="f-ref">Fakturareferens</label><input id="f-ref" name="fakturareferens" defaultValue={data.fakturareferens} /></div>
              <div className="falt"><label htmlFor="f-mejl">Fakturamejl</label><input id="f-mejl" type="email" name="fakturamejl" defaultValue={data.fakturamejl} /></div>
            </div>
            <label className="kryss"><input type="checkbox" name="villkor" value="ja" required /> <span>Jag har läst <Link href="/villkor" className="textlank">bokningsvillkoren</Link>. Bokningen blir bindande när du fått en bekräftelse från oss.</span></label>
            {fel && <p className="fel" role="alert">Det gick inte att skicka. Försök igen eller ring oss.</p>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button className="knapp knapp--kant" type="button" onClick={() => setSteg(0)}>Tillbaka</button>
              <button className="knapp knapp--mork" type="submit" disabled={skickar}>{skickar ? "Skickar" : "Skicka bokningen"}</button>
            </div>
          </form>
        )}

        {steg === 2 && (
          <div className="vitkort">
            <span className="eyebrow">Tack {data.namn?.split(" ")[0]}</span>
            <h2 style={{ fontSize: 34 }}>Din bokning är skickad</h2>
            <p>Vi bekräftar platsen till {data.epost} inom en arbetsdag. Därefter får du praktisk information om kursgården och förberedelserna.</p>
            <div style={{ borderTop: "1px solid var(--ink-15)", paddingTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              <b style={{ fontSize: 21 }}>Känner du någon som vill gå UGL?</b>
              <p style={{ color: "var(--ink-70)", fontSize: 16 }}>Tipsa en kollega om kursveckorna. Gruppen ska bestå av främlingar, så kollegan väljer en annan vecka än du.</p>
              <Delning path="/kurser" plats="bokning-klar" text="Jag ska gå UGL, Utveckling av grupp och ledare. Här är alla kursveckor i Sverige." />
            </div>
          </div>
        )}
      </div>

      <aside className="bok__sida" aria-label="Din kursvecka">
        <KursgardBild kursgard={k.kursgard} hojd={180} />
        <span className="kort__vecka">Vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
        <h2 style={{ fontSize: 28 }}>{k.kursgard}</h2>
        <span className="kort__ort">{k.ort}{k.handledare.length ? ` · ${k.handledare.join(" och ")}` : ""}</span>
        <dl className="summa">
          <dt>Kursavgift</dt><dd>{formatKr(k.kurspris)}</dd>
          <dt>Kost och logi</dt><dd>{k.alltIngar ? "Ingår" : formatKr(k.logipris)}</dd>
          <dt className="t">Totalt exkl. moms</dt><dd className="t">{formatKr(k.totalpris)}</dd>
        </dl>
        <KursgardInfo kursgard={k.kursgard} />
        <ul className="trygg trygg--lodrat">
          <li>Handledare certifierade av Försvarshögskolan</li>
          <li>Faktura efter bekräftelse</li>
          <li>Personlig kontakt före kursen</li>
        </ul>
        <Link href="/kurser" className="textlank" style={{ fontSize: 15 }}>Byt vecka</Link>
      </aside>
    </div>
  );
}
