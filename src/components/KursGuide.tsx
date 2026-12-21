"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Kurs } from "@/data/kurser";
import { formatKr, formatPeriod } from "@/data/kurser";
import { GUIDE_REGIONER, guideRegion, regionNamn, type GuideRegion } from "@/lib/region";
import { NAR_VAL, filtrera, topp3, varfor, antalMatchande, type Nar, type Urval } from "@/lib/urval";
import { RESTID_VAL, UTGANGSORTER, hittaOrt, restidMin, restidText } from "@/lib/restid";
import { SparaKnapp } from "./Sparade";
import { Delning } from "./Delning";
import { UglBrevet } from "./UglBrevet";
import { KursgardBild, KursgardInfo, KursgardMini, KursgardTaggar } from "./Kursgard";
import { Trygghet } from "./Trygghet";
import { sparHandelse } from "@/lib/sparning";
import { chefMailto } from "@/lib/chef";
import { SITE } from "@/lib/site";

type Props = { kurser: Kurs[]; start?: Urval };

function prisText(k: Kurs) {
  return k.alltIngar ? "Kost och logi ingår" : `varav kost och logi ${formatKr(k.logipris)}`;
}

export function KursGuide({ kurser, start }: Props) {
  const [u, setU] = useState<Urval>(start ?? {});
  const [steg, setSteg] = useState<1 | 2 | 3 | 4>(start?.nar && start?.fran && start?.restid !== undefined ? 4 : start?.nar && start?.fran ? 3 : start?.nar ? 2 : 1);
  const [visaAlla, setVisaAlla] = useState(false);
  const [gissadOrt, setGissadOrt] = useState<string | undefined>(undefined);
  const [valdOrt, setValdOrt] = useState<string>(start?.fran ?? "");
  const [vald, setVald] = useState<Kurs | null>(null);

  useEffect(() => {
    let avbruten = false;
    fetch("/api/plats").then((r) => (r.ok ? r.json() : null)).then((d) => {
      const ort = hittaOrt(d?.stad ? decodeURIComponent(d.stad) : undefined);
      if (!avbruten && ort) { setGissadOrt(ort); setValdOrt((v) => v || ort); }
    }).catch(() => {});
    return () => { avbruten = true; };
  }, []);

  const forslag = useMemo(() => topp3(kurser, u), [kurser, u]);
  useEffect(() => { if (steg === 4) sparHandelse("forslag_visade", { antal: forslag.length }); }, [steg, forslag.length]);
  const antal = useMemo(() => antalMatchande(kurser, u), [kurser, u]);

  function valj<K extends keyof Urval>(k: K, v: Urval[K], nasta: 2 | 3 | 4) {
    sparHandelse("guide_svar", { fraga: String(k), svar: String(v) });
    setU((x) => ({ ...x, [k]: v }));
    setSteg(nasta);
  }

  if (visaAlla) return <><AllaVeckor kurser={kurser} start={u} onVald={setVald} vald={vald} tillbaka={() => setVisaAlla(false)} />{vald && <VeckoPanel k={vald} fran={u.fran} stang={() => setVald(null)} />}</>;

  const restidNamn = RESTID_VAL.find((r) => r.min === u.restid)?.namn;
  return (
    <>
      {steg < 4 ? (
        <div className="guide">
          <div className="guide__topp">
            <span className="guide__steg">Fråga {steg} av 3</span>
            <span className="guide__bar" aria-hidden="true"><span style={{ width: `${(steg / 3) * 100}%` }} /></span>
          </div>
          {steg === 1 && (
            <>
              <h2>När vill du gå?</h2>
              <div className="val">
                {NAR_VAL.map((n) => <button key={n.id} type="button" onClick={() => valj("nar", n.id as Nar, 2)}>{n.namn}<small>{n.text}</small></button>)}
              </div>
            </>
          )}
          {steg === 2 && (
            <>
              <h2>Var utgår du från?</h2>
              <p style={{ color: "var(--ink-70)", fontSize: 17 }}>Vi räknar ut ungefär hur lång resan blir till varje kursgård.</p>
              <form className="ort-val" onSubmit={(e) => { e.preventDefault(); if (valdOrt) valj("fran", valdOrt, 3); }}>
                <label className="vh" htmlFor="g-ort">Ort</label>
                <select id="g-ort" value={valdOrt} onChange={(e) => setValdOrt(e.target.value)} required>
                  <option value="" disabled>Välj ort</option>
                  {UTGANGSORTER.map((o) => <option key={o.namn} value={o.namn}>{o.namn}</option>)}
                </select>
                <button type="submit" className="knapp knapp--mork" disabled={!valdOrt}>Fortsätt</button>
                {gissadOrt && valdOrt === gissadOrt && <span className="forslag-tag">Förslag utifrån var du är</span>}
              </form>
              <button type="button" className="lankknapp" style={{ alignSelf: "flex-start" }} onClick={() => { setU((x) => ({ ...x, fran: undefined, restid: 0 })); sparHandelse("guide_svar", { fraga: "fran", svar: "hoppa" }); setSteg(4); }}>Platsen spelar ingen roll</button>
            </>
          )}
          {steg === 3 && (
            <>
              <h2>Hur långt vill du resa från {u.fran}?</h2>
              <div className="val">
                {RESTID_VAL.map((r) => <button key={r.min} type="button" onClick={() => valj("restid", r.min, 4)}>{r.namn}<small>{r.text}</small></button>)}
              </div>
            </>
          )}
          <div className="guide__fot">
            {steg > 1 ? <button type="button" className="lankknapp" onClick={() => setSteg((steg - 1) as 1 | 2)}>Tillbaka</button> : <span />}
            <button type="button" className="lankknapp" onClick={() => setVisaAlla(true)}>Hoppa över och visa alla veckor</button>
          </div>
        </div>
      ) : (
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 24, padding: 0 }}>
          <div className="sek__topp" style={{ marginBottom: 0 }}>
            <div>
              <span className="eyebrow">Dina förslag</span>
              <h2 className="rubrik">{forslag.length ? "Tre förslag som passar dig" : "Inga lediga veckor med de svaren"}</h2>
              <p className="ingress">
                {NAR_VAL.find((n) => n.id === u.nar)?.namn ?? "Alla datum"}{u.fran ? ` · från ${u.fran}` : ""}{restidNamn && u.restid ? `, ${restidNamn.toLowerCase()}` : ""}. {antal} kurstillfällen matchar.
              </p>
            </div>
            <button type="button" className="knapp knapp--kant knapp--sm" onClick={() => setSteg(1)}>Ändra svar</button>
          </div>
          {forslag.length > 0 ? (
            <div className="forslag">
              {forslag.map((k, i) => (
                <article key={k.id} className={`fkort${i === 0 ? " fkort--topp" : ""}`}>
                  {i === 0 && <span className="fkort__badge">Vårt förslag</span>}
                  <KursgardBild kursgard={k.kursgard} hojd={150} rund={false} />
                  <div className="fkort__in">
                    <span className="fkort__varfor">{i === 0 ? varfor(k, u) : "Alternativ att jämföra med"}</span>
                    <span className="kort__vecka">Vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
                    <h3 className="kort__namn">{k.kursgard}</h3>
                    <span className="kort__ort">{k.ort}</span>
                    {u.fran && <span className="restid">{restidText(restidMin(k, u.fran), u.fran)}</span>}
                    <KursgardTaggar kursgard={k.kursgard} />
                    <a className="fkort__chef" href={chefMailto(k, typeof window !== "undefined" ? window.location.origin : SITE.url)} onClick={() => sparHandelse("chef_mejl", { plats: "forslag", vecka: k.vecka })}>Skicka till din chef</a>
                    <div className="fkort__fot">
                      <span className="kort__pris"><b>{formatKr(k.totalpris)}</b><span>exkl. moms, {prisText(k)}</span></span>
                      <span className="fkort__fotknappar">
                        <SparaKnapp k={k} liten />
                        <button type="button" className="knapp knapp--mork knapp--sm" onClick={() => { setVald(k); sparHandelse("valj_vecka", { plats: i === 0 ? "forslag_topp" : "forslag", vecka: k.vecka }); }}>Välj</button>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="info">Prova ett annat tidsfönster eller en längre restid. Du kan också få besked när nya veckor kommer upp via UGL-brevet nedan.</p>
          )}
          <p className="info">Spara de veckor du gillar med hjärtat, upp till tre. Sedan kan du skicka dem till dig själv eller till din chef från "Mina veckor".</p>
          <div className="hjalp">
            <span><b>Passar ingen vecka?</b><br />Vi ringer upp och hittar en vecka som fungerar för dig.</span>
            <span style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/kontakt" className="knapp knapp--gul knapp--sm">Bli uppringd</Link>
              <a href={`tel:${SITE.phoneIntl}`} className="knapp knapp--kant knapp--sm">{SITE.phone}</a>
            </span>
          </div>
          <div className="gissning">
            <span>Vill du jämföra själv? Se alla veckor i en lista.</span>
            <button type="button" className="knapp knapp--kant knapp--sm" onClick={() => setVisaAlla(true)}>Visa alla veckor</button>
          </div>
          <div className="vitkort">
            <div>
              <span className="eyebrow">Inte redo än?</span>
              <h3 className="h3" style={{ fontSize: 26, marginTop: 6 }}>Få nya kursveckor till mejlen</h3>
            </div>
            <UglBrevet id="guide-nl" kompakt />
          </div>
        </div>
      )}
      {vald && <VeckoPanel k={vald} fran={u.fran} stang={() => setVald(null)} />}
    </>
  );
}

function AllaVeckor({ kurser, start, onVald, vald, tillbaka }: { kurser: Kurs[]; start: Urval; onVald: (k: Kurs) => void; vald: Kurs | null; tillbaka: () => void }) {
  const [region, setRegion] = useState<GuideRegion | "alla">(start.region ?? "alla");
  const [nar, setNar] = useState<Nar>(start.nar ?? "vet-ej");
  const [baraLediga, setBaraLediga] = useState(true);
  const [sida, setSida] = useState(0);
  const [kgSida, setKgSida] = useState<Record<string, number>>({});
  useEffect(() => { setSida(0); setKgSida({}); }, [region, nar, baraLediga]);
  const lista = filtrera(kurser, { region, nar }).filter((k) => !baraLediga || k.status === "L");
  const rt = (k: Kurs) => restidMin(k, start.fran) ?? 0;
  const veckor = gruppera(lista, (k) => k.start).map(([s0, ks]) => [s0, [...ks].sort((a, b) => rt(a) - rt(b) || a.totalpris - b.totalpris)] as [string, Kurs[]]);
  const antalSidor = Math.max(1, Math.ceil(veckor.length / PER_SIDA));
  const aktuellSida = Math.min(sida, antalSidor - 1);
  const synliga = veckor.slice(aktuellSida * PER_SIDA, aktuellSida * PER_SIDA + PER_SIDA);
  const manader = gruppera(synliga, ([start]) => manadNamn(start));
  const [markerad, setMarkerad] = useState<string | null>(null);
  const topp = () => setTimeout(() => document.querySelector(".veckohopp, .mgrupp")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  function hoppa(start: string) {
    const idx = veckor.findIndex(([s0]) => s0 === start);
    if (idx >= 0) setSida(Math.floor(idx / PER_SIDA));
    setMarkerad(start);
    sparHandelse("hoppa_vecka", { start });
    setTimeout(() => document.getElementById(`vecka-${start}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="sek__topp" style={{ marginBottom: 0 }}>
        <h2 className="rubrik">Alla kursveckor</h2>
        <button type="button" className="knapp knapp--kant knapp--sm" onClick={tillbaka}>Tillbaka till guiden</button>
      </div>
      <div className="filter2" role="group" aria-label="Filtrera veckor">
        <div className="filter2__rad"><span>Var</span>
          {[{ id: "alla", namn: "Hela Sverige" }, ...GUIDE_REGIONER].map((r) => <button key={r.id} type="button" className="chip" aria-pressed={region === r.id} onClick={() => setRegion(r.id as GuideRegion | "alla")}>{r.namn}</button>)}
        </div>
        <div className="filter2__rad"><span>När</span>
          {NAR_VAL.map((n) => <button key={n.id} type="button" className="chip" aria-pressed={nar === n.id} onClick={() => setNar(n.id)}>{n.id === "vet-ej" ? "Alla datum" : n.namn}</button>)}
        </div>
        <label className="kryss"><input type="checkbox" checked={baraLediga} onChange={(e) => setBaraLediga(e.target.checked)} /> Visa bara veckor med lediga platser</label>
      </div>
      <p aria-live="polite" style={{ color: "var(--ink-50)", fontSize: 15 }}>{veckor.length} kursveckor · {lista.length} kurstillfällen</p>
      {veckor.length > PER_SIDA && (
        <nav className="veckohopp" aria-label="Hoppa till månad">
          <span>Hoppa till</span>
          {gruppera(veckor, ([s0]) => manadNamn(s0)).map(([man, vl]) => (
            <button key={man} type="button" aria-pressed={synliga.some(([s0]) => manadNamn(s0) === man)} onClick={() => hoppa(vl[0][0])}>{man.split(" ")[0].slice(0, 3)}</button>
          ))}
        </nav>
      )}
      {manader.map(([man, vlist]) => (
        <section key={man} className="mgrupp" aria-label={man}>
          <h3 className="mgrupp__rubrik">{man}</h3>
          {vlist.map(([start, allaKs]) => {
            const kgs = kgSida[start] ?? 0;
            const ks = allaKs.slice(kgs * PER_SIDA, kgs * PER_SIDA + PER_SIDA);
            const flerKg = allaKs.length > PER_SIDA;
            const nastaKg = (kgs + 1) * PER_SIDA < allaKs.length ? kgs + 1 : 0;
            return (
            <article key={start} id={`vecka-${start}`} className={`vkort${markerad === start ? " is-markerad" : ""}`}>
              <header className="vkort__topp">
                <span className="vkort__v">Vecka {ks[0].vecka}</span>
                <b className="vkort__datum">{ks[0].start} - {ks[0].slut}</b>
                <span className="vkort__antal">{allaKs.length === 1 ? "1 kursgård" : `${allaKs.length} kursgårdar`}</span>
              </header>
              <ul className="vlista">
                {ks.map((k) => (
                  <li key={k.id} id={k.id} className="vrad">
                    <KursgardMini kursgard={k.kursgard} />
                    <span className="vrad__plats"><b>{k.kursgard}</b><KursgardTaggar kursgard={k.kursgard} max={1} extra={allaKs.length > 1 && k.totalpris === Math.min(...allaKs.map((x) => x.totalpris)) && allaKs.some((x) => x.totalpris !== k.totalpris) ? "Lägst pris" : undefined} /></span>
                    <span className="vrad__ort">{k.ort}</span>
                    <span className="vrad__pris"><b>{formatKr(k.totalpris)}</b><span>exkl. moms</span></span>
                    <span className={`status${k.status === "F" ? " status--full" : ""}`}>{k.status === "L" ? "Lediga platser" : "Fullbokad"}</span>
                    <SparaKnapp k={k} liten />
                    <button type="button" className="knapp knapp--mork knapp--sm" onClick={() => { onVald(k); sparHandelse("valj_vecka", { plats: "lista", vecka: k.vecka }); }} aria-label={`Välj vecka ${k.vecka} på ${k.kursgard}`}>Välj</button>
                  </li>
                ))}
              </ul>
              {flerKg && (
                <button type="button" className="vkort__fler" onClick={() => { setKgSida((x) => ({ ...x, [start]: nastaKg })); sparHandelse("fler_kursgardar", { start }); }}>
                  {nastaKg === 0 ? "Visa de första igen" : `Visa fler kursgårdar den här veckan (${Math.min(PER_SIDA, allaKs.length - nastaKg * PER_SIDA)} till)`}
                </button>
              )}
            </article>
            );
          })}
        </section>
      ))}
      {antalSidor > 1 && (
        <nav className="sidbyte" aria-label="Fler veckor">
          <button type="button" className="knapp knapp--kant knapp--sm" disabled={aktuellSida === 0} onClick={() => { setSida(aktuellSida - 1); topp(); }}>Tidigare veckor</button>
          <span>Vecka {synliga[0]?.[1][0].vecka} till {synliga[synliga.length - 1]?.[1][0].vecka} · visar {synliga.length} av {veckor.length} veckor</span>
          <button type="button" className="knapp knapp--mork knapp--sm" disabled={aktuellSida >= antalSidor - 1} onClick={() => { setSida(aktuellSida + 1); topp(); sparHandelse("fler_veckor", { sida: aktuellSida + 1 }); }}>Visa 3 senare veckor</button>
        </nav>
      )}
      <div className="vitkort">
        <div><span className="eyebrow">Bevaka</span><h3 className="h3" style={{ fontSize: 24, marginTop: 6 }}>Få mejl när nya veckor släpps</h3><p style={{ color: "var(--ink-70)", fontSize: 16, marginTop: 4 }}>Hittar du ingen vecka som passar nu? Vi hör av oss när nya datum kommer upp.</p></div>
        <UglBrevet id="lista-nl" kompakt region={region !== "alla" ? region : undefined} />
      </div>
      {lista.length === 0 && <p className="info">Inga veckor matchar. Prova ett annat urval.</p>}
    </div>
  );
}

function VeckoPanel({ k, fran, stang }: { k: Kurs; fran?: string; stang: () => void }) {
  const [chef, setChef] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && stang();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [stang]);
  const path = `/vecka/${k.id}`;
  const lank = typeof window !== "undefined" ? `${window.location.origin}${path}?utm_source=chef&utm_medium=delning&utm_campaign=chefsmejl` : path;
  const chefText = `Hej!\n\nJag skulle vilja gå UGL, Utveckling av grupp och ledare, vecka ${k.vecka} (${formatPeriod(k.start, k.slut)}) på ${k.kursgard}.\n\nPris: ${formatKr(k.totalpris)} exkl. moms, ${prisText(k)}.\n\nMer om veckan: ${lank}\n\nKan vi prata om det?`;
  return (
    <div className="panel2" role="dialog" aria-modal="true" aria-labelledby="panel-rubrik">
      <button type="button" className="panel2__bak" aria-label="Stäng" onClick={stang} />
      <div className="panel2__in">
        <div className="panel2__topp">
          <div>
            <span className="kort__vecka">Vecka {k.vecka} · {formatPeriod(k.start, k.slut)}</span>
            <h2 id="panel-rubrik" style={{ fontSize: 34, marginTop: 6 }}>{k.kursgard}</h2>
          </div>
          <button type="button" className="stang" onClick={stang} aria-label="Stäng">×</button>
        </div>
        <KursgardBild kursgard={k.kursgard} />
        <KursgardInfo kursgard={k.kursgard} />
        <dl className="fakta">
          <dt>Ort</dt><dd>{k.ort}{fran ? <><br /><span className="restid">{restidText(restidMin(k, fran), fran)}</span></> : null}</dd>
          <dt>Handledare</dt><dd>{k.handledare.length ? k.handledare.join(" och ") : "Meddelas senare"}</dd>
          <dt>Kursavgift</dt><dd>{formatKr(k.kurspris)}</dd>
          <dt>Kost och logi</dt><dd>{k.alltIngar ? "Ingår" : formatKr(k.logipris)}</dd>
          <dt>Totalt</dt><dd><b>{formatKr(k.totalpris)}</b> exkl. moms</dd>
          <dt>Status</dt><dd className={`status${k.status === "F" ? " status--full" : ""}`}>{k.status === "L" ? "Lediga platser" : "Fullbokad"}</dd>
        </dl>
        {k.status === "L" ? (
          <><Link href={`/boka?kurs=${encodeURIComponent(k.id)}`} className="knapp knapp--mork knapp--bred" onClick={() => sparHandelse("reservera_klick", { plats: "panel", vecka: k.vecka })}>Reservera plats</Link><SparaKnapp k={k} /><Trygghet /></>
        ) : (
          <Link href={`/kontakt?typ=bevaka&kurs=${encodeURIComponent(k.id)}`} className="knapp knapp--kant knapp--bred">Få besked om en plats blir ledig</Link>
        )}
        <button type="button" className="chef" aria-expanded={chef} onClick={() => setChef(!chef)}>Be din chef om godkännande <span aria-hidden="true">{chef ? "−" : "+"}</span></button>
        {chef && (
          <div className="chef__form">
            <p style={{ fontSize: 16 }}>Färdigt mejl med datum, pris och länk. Du skickar det från din egen mejl.</p>
            <a className="knapp knapp--mork" href={`mailto:?subject=${encodeURIComponent(`UGL vecka ${k.vecka}`)}&body=${encodeURIComponent(chefText)}`}>Öppna mejlet</a>
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <b>Dela veckan</b>
          <Delning path={path} plats="kursveckor" text={`UGL vecka ${k.vecka} på ${k.kursgard}, ${formatPeriod(k.start, k.slut)}.`} />
        </div>
      </div>
    </div>
  );
}

const PER_SIDA = 3;
const MANADER = ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"];
function manadNamn(iso: string) { const [y, m] = iso.split("-").map(Number); return `${MANADER[m - 1]} ${y}`; }
function gruppera<T>(arr: T[], nyckel: (x: T) => string): [string, T[]][] {
  const m = new Map<string, T[]>();
  for (const x of arr) { const n = nyckel(x); if (!m.has(n)) m.set(n, []); m.get(n)!.push(x); }
  return [...m.entries()];
}
