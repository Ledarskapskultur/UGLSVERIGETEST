"use client";
import Link from "next/link";
import { useState } from "react";
import type { Kurs } from "@/data/kurser";
import { formatKr, formatPeriod } from "@/data/kurser";
import { Delning } from "./Delning";
import { KursgardBild, KursgardInfo } from "./Kursgard";
import { sparHandelse } from "@/lib/sparning";

/** Reservation i ett steg: namn, mejl och mobil. Fakturauppgifter lämnas via länken i mejlet. */
export function BokaFlode({ k }: { k: Kurs }) {
  const [klar, setKlar] = useState<{ namn: string; epost: string } | null>(null);
  const [skickar, setSkickar] = useState(false);
  const [fel, setFel] = useState(false);

  async function skicka(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSkickar(true); setFel(false);
    const d: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((v, key) => { d[key] = String(v); });
    try {
      const sp = new URLSearchParams(window.location.search);
      const r = await fetch("/api/kontakt", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, typ: "reservation", kurs: k.id, vecka: String(k.vecka), kursgard: k.kursgard, period: formatPeriod(k.start, k.slut), pris: String(k.totalpris), utm_source: sp.get("utm_source") ?? "", utm_campaign: sp.get("utm_campaign") ?? "" }),
      });
      if (!r.ok) throw new Error();
      setKlar({ namn: d.namn ?? "", epost: d.epost ?? "" });
      sparHandelse("reservation_skickad", { vecka: k.vecka, kursgard: k.kursgard });
    } catch { setFel(true); } finally { setSkickar(false); }
  }

  return (
    <div className="bok">
      <div className="bok__main">
        {!klar ? (
          <form className="vitkort" onSubmit={skicka}>
            <div>
              <h2 style={{ fontSize: 30 }}>Reservera din plats</h2>
              <p style={{ color: "var(--ink-70)", fontSize: 16, marginTop: 6 }}>Tre uppgifter räcker. Fakturauppgifter och det praktiska fyller du i via länken i mejlet du får direkt.</p>
            </div>
            <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="falt"><label htmlFor="r-namn">För- och efternamn</label><input id="r-namn" name="namn" required autoComplete="name" /></div>
            <div className="nl__rad">
              <div className="falt"><label htmlFor="r-epost">Mejladress</label><input id="r-epost" type="email" name="epost" required autoComplete="email" /></div>
              <div className="falt"><label htmlFor="r-tel">Mobilnummer</label><input id="r-tel" type="tel" name="telefon" required autoComplete="tel" /></div>
            </div>
            <label className="kryss"><input type="checkbox" name="villkor" value="ja" required /> <span>Jag har läst <Link href="/villkor" className="textlank">villkoren</Link>. Platsen blir bokad när fakturauppgifterna är ifyllda.</span></label>
            {fel && <p className="fel" role="alert">Det gick inte att skicka. Försök igen eller ring oss.</p>}
            <button className="knapp knapp--mork" type="submit" disabled={skickar}>{skickar ? "Reserverar" : "Reservera plats"}</button>
          </form>
        ) : (
          <div className="vitkort">
            <span className="eyebrow">Tack {klar.namn.split(" ")[0]}</span>
            <h2 style={{ fontSize: 34 }}>Din plats är reserverad</h2>
            <p>Vi har skickat ett mejl till <b>{klar.epost}</b>. Där finns en länk där du fyller i fakturauppgifter, kost och det praktiska. Då är platsen bokad.</p>
            <p className="info">Hittar du inte mejlet? Titta i skräpposten eller ring oss.</p>
            <div style={{ borderTop: "1px solid var(--ink-15)", paddingTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              <b style={{ fontSize: 21 }}>Känner du någon som vill gå UGL?</b>
              <p style={{ color: "var(--ink-70)", fontSize: 16 }}>Tipsa en kollega om kursveckorna. Gruppen ska bestå av främlingar, så kollegan väljer en annan vecka än du.</p>
              <Delning path="/kurser" plats="reservation-klar" text="Jag ska gå UGL, Utveckling av grupp och ledare. Här är alla kursveckor i Sverige." />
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
          <li>Kostnadsfri reservation, inget betalas nu</li>
          <li><Link href="/villkor" className="textlank">Avbokningsvillkor</Link></li>
          <li>Personlig kontakt före kursen</li>
        </ul>
        <Link href="/kurser" className="textlank" style={{ fontSize: 15 }}>Byt vecka</Link>
      </aside>
    </div>
  );
}
