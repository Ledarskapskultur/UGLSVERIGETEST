"use client";
import Link from "next/link";
import { useState } from "react";
import { KURSER, formatKr, formatPeriod, type Kurs } from "@/data/kurser";
import { anlaggningFor } from "@/data/anlaggningar";
import { useSparade, MAX_SPARADE } from "@/lib/sparade";
import { sparHandelse } from "@/lib/sparning";

/** Knapp för att spara ett kurstillfälle, max tre. */
export function SparaKnapp({ k, liten }: { k: Kurs; liten?: boolean }) {
  const s = useSparade();
  const [fullMeddelande, setFullMeddelande] = useState(false);
  const ar = s.sparad(k.id);
  return (
    <span className="spara">
      <button
        type="button"
        className={`spara__knapp${ar ? " is-sparad" : ""}${liten ? " spara__knapp--liten" : ""}`}
        aria-pressed={ar}
        aria-label={ar ? `Ta bort vecka ${k.vecka} på ${k.kursgard} från dina sparade` : `Spara vecka ${k.vecka} på ${k.kursgard}`}
        onClick={() => {
          const r = s.vaxla(k.id);
          setFullMeddelande(r === "full");
          if (r !== "full") sparHandelse(r === "sparad" ? "spara_vecka" : "ta_bort_sparad", { vecka: k.vecka });
        }}
      >
        <span aria-hidden="true">{ar ? "♥" : "♡"}</span>{liten ? null : ar ? " Sparad" : " Spara"}
      </button>
      {fullMeddelande && <span className="spara__full" role="status">Du har redan sparat {MAX_SPARADE}. Ta bort en först.</span>}
    </span>
  );
}

function chefText(lista: Kurs[], origin: string) {
  const rader = lista.map((k, i) => `${i + 1}. Vecka ${k.vecka}, ${formatPeriod(k.start, k.slut)}: ${anlaggningFor(k.kursgard)?.namn ?? k.kursgard}, ${k.ort}. ${formatKr(k.totalpris)} exkl. moms. ${origin}/vecka/${k.id}?utm_source=chef&utm_medium=delning&utm_campaign=sparade`).join("\n");
  return `Hej!\n\nJag skulle vilja gå UGL, Utveckling av grupp och ledare. Här är ${lista.length === 1 ? "veckan" : "veckorna"} som passar mig:\n\n${rader}\n\nVilken fungerar bäst för dig?`;
}

/** Flytande ruta med sparade veckor: skicka till mig, skicka till chefen, reservera. */
export function MinaVeckor() {
  const s = useSparade();
  const [oppen, setOppen] = useState(false);
  const [lage, setLage] = useState<"lista" | "mejl" | "skickat">("lista");
  const [skickar, setSkickar] = useState(false);
  const [fel, setFel] = useState(false);
  const lista = s.ids.map((id) => KURSER.find((k) => k.id === id)).filter((k): k is Kurs => !!k);
  if (lista.length === 0) return null;

  async function skicka(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSkickar(true); setFel(false);
    const epost = String(new FormData(e.currentTarget).get("epost") || "");
    try {
      const r = await fetch("/api/kontakt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ typ: "sparade", epost, kurser: lista.map((k) => k.id).join(","), webbplats: String(new FormData(e.currentTarget).get("webbplats") || "") }) });
      if (!r.ok) throw new Error();
      setLage("skickat"); sparHandelse("sparade_mejl", { antal: lista.length });
    } catch { setFel(true); } finally { setSkickar(false); }
  }

  return (
    <div className={`mina${oppen ? " is-oppen" : ""}`}>
      {!oppen ? (
        <button type="button" className="mina__flik" onClick={() => { setOppen(true); setLage("lista"); }}>
          <span aria-hidden="true">♥</span> Mina veckor <b>{lista.length}/{MAX_SPARADE}</b>
        </button>
      ) : (
        <div className="mina__ruta" role="dialog" aria-label="Mina sparade veckor">
          <div className="mina__topp">
            <b>Mina veckor ({lista.length}/{MAX_SPARADE})</b>
            <button type="button" className="stang" aria-label="Stäng" onClick={() => setOppen(false)}>×</button>
          </div>
          <ul className="mina__lista">
            {lista.map((k) => (
              <li key={k.id}>
                <div>
                  <span className="kort__vecka">Vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
                  <b>{anlaggningFor(k.kursgard)?.namn ?? k.kursgard}</b>
                  <span className="mina__ort">{k.ort} · {formatKr(k.totalpris)} exkl. moms</span>
                </div>
                <div className="mina__knappar">
                  <Link href={`/boka?kurs=${encodeURIComponent(k.id)}`} className="knapp knapp--mork knapp--sm" onClick={() => sparHandelse("reservera_klick", { plats: "mina_veckor", vecka: k.vecka })}>Reservera</Link>
                  <button type="button" className="lankknapp" onClick={() => s.ta_bort(k.id)} aria-label={`Ta bort vecka ${k.vecka}`}>Ta bort</button>
                </div>
              </li>
            ))}
          </ul>
          {lage === "lista" && (
            <div className="mina__val">
              <button type="button" className="knapp knapp--kant knapp--bred" onClick={() => setLage("mejl")}>Skicka till mig</button>
              <a className="knapp knapp--kant knapp--bred" href={`mailto:?subject=${encodeURIComponent("UGL: veckor som passar mig")}&body=${encodeURIComponent(chefText(lista, typeof window !== "undefined" ? window.location.origin : ""))}`} onClick={() => sparHandelse("chef_mejl", { plats: "mina_veckor", antal: lista.length })}>Skicka till chefen</a>
              <p className="mina__not">Inget reserveras förrän du trycker Reservera.</p>
            </div>
          )}
          {lage === "mejl" && (
            <form className="mina__val" onSubmit={skicka}>
              <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="vh" htmlFor="mina-epost">Din mejladress</label>
              <input id="mina-epost" className="mina__input" type="email" name="epost" required autoComplete="email" placeholder="Din mejladress" />
              <button type="submit" className="knapp knapp--mork knapp--bred" disabled={skickar}>{skickar ? "Skickar" : "Skicka veckorna"}</button>
              {fel && <p className="fel" role="alert">Det gick inte att skicka. Försök igen.</p>}
              <button type="button" className="lankknapp" onClick={() => setLage("lista")}>Tillbaka</button>
            </form>
          )}
          {lage === "skickat" && <p className="ok-ruta" role="status">Skickat. Du får ett mejl med veckorna och en knapp för att reservera.</p>}
        </div>
      )}
    </div>
  );
}
