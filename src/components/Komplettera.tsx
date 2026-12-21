"use client";
import { useState } from "react";
import type { Kurs } from "@/data/kurser";
import { formatPeriod } from "@/data/kurser";

/** Sidan deltagaren kommer till från mejlet: fakturauppgifter och det praktiska. */
export function Komplettera({ k, epost }: { k: Kurs; epost: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function skicka(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const d: Record<string, string> = { typ: "komplettering", kurs: k.id, vecka: String(k.vecka), kursgard: k.kursgard, period: formatPeriod(k.start, k.slut) };
    new FormData(e.currentTarget).forEach((v, key) => { d[key] = String(v); });
    try { const r = await fetch("/api/kontakt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); setState(r.ok ? "ok" : "err"); } catch { setState("err"); }
  }
  if (state === "ok") return <div className="vitkort"><h2 style={{ fontSize: 30 }}>Klart, din plats är bokad</h2><p>Vi skickar en bekräftelse och fakturan till de uppgifter du lämnat. Före kursen hör vi av oss med praktisk information om kursgården.</p></div>;
  return (
    <form className="vitkort" onSubmit={skicka}>
      <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <h2 style={{ fontSize: 28 }}>Fakturering</h2>
      <div className="nl__rad">
        <div className="falt"><label htmlFor="k-org">Organisation</label><input id="k-org" name="organisation" required autoComplete="organization" /></div>
        <div className="falt"><label htmlFor="k-orgnr">Organisationsnummer</label><input id="k-orgnr" name="orgnr" /></div>
      </div>
      <div className="nl__rad">
        <div className="falt"><label htmlFor="k-ref">Fakturareferens</label><input id="k-ref" name="fakturareferens" /></div>
        <div className="falt"><label htmlFor="k-fmejl">Mejl för faktura</label><input id="k-fmejl" type="email" name="fakturamejl" /></div>
      </div>
      <div className="falt"><label htmlFor="k-adr">Fakturaadress (om fakturan ska gå på papper)</label><input id="k-adr" name="fakturaadress" autoComplete="street-address" /></div>
      <h2 style={{ fontSize: 28, marginTop: 8 }}>Det praktiska</h2>
      <div className="nl__rad">
        <div className="falt"><label htmlFor="k-roll">Din roll</label><input id="k-roll" name="roll" autoComplete="organization-title" /></div>
        <div className="falt"><label htmlFor="k-kost">Kost eller allergier</label><input id="k-kost" name="kost" /></div>
      </div>
      <div className="falt"><label htmlFor="k-ovr">Något mer vi bör veta? (valfritt)</label><textarea id="k-ovr" name="meddelande" /></div>
      <input type="hidden" name="epost" value={epost} />
      {state === "err" && <p className="fel" role="alert">Det gick inte att skicka. Försök igen eller ring oss.</p>}
      <button className="knapp knapp--mork" type="submit" disabled={state === "sending"}>{state === "sending" ? "Skickar" : "Bekräfta bokningen"}</button>
    </form>
  );
}
