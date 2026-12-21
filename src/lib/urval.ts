import type { Kurs } from "@/data/kurser";
import { guideRegion, type GuideRegion } from "./region";
import { restidMin, restidText } from "./restid";

export type Nar = "snart" | "halvar" | "senare" | "vet-ej";
export type Viktigast = "tid" | "pris" | "plats" | "handledare";

export const NAR_VAL: { id: Nar; namn: string; text: string }[] = [
  { id: "snart", namn: "Så snart som möjligt", text: "Inom tre månader" },
  { id: "halvar", namn: "Inom ett halvår", text: "Om tre till sex månader" },
  { id: "senare", namn: "Senare", text: "Om mer än ett halvår" },
  { id: "vet-ej", namn: "Vet inte än", text: "Visa alla veckor" },
];

export const VIKTIGAST_VAL: { id: Viktigast; namn: string; text: string }[] = [
  { id: "tid", namn: "Att komma iväg snart", text: "Vi visar de tidigaste veckorna först" },
  { id: "pris", namn: "Ett lägre totalpris", text: "Vi visar de billigaste veckorna först" },
  { id: "plats", namn: "En fin kursgård", text: "Vi blandar kursgårdar så du kan jämföra" },
  { id: "handledare", namn: "Vilka handledarna är", text: "Vi visar veckor med namngivna handledare" },
];

const DAG = 86_400_000;

export function inomTid(k: Kurs, nar: Nar | undefined, idag = new Date()): boolean {
  if (!nar || nar === "vet-ej") return true;
  const dagar = (new Date(k.start + "T00:00:00Z").getTime() - idag.getTime()) / DAG;
  if (nar === "snart") return dagar <= 92;
  if (nar === "halvar") return dagar > 92 && dagar <= 183;
  return dagar > 183;
}

export type Urval = { region?: GuideRegion | "alla"; nar?: Nar; viktigast?: Viktigast; fran?: string; restid?: number };

export function filtrera(kurser: Kurs[], u: Urval, idag = new Date()): Kurs[] {
  return kurser.filter((k) => (!u.region || u.region === "alla" || guideRegion(k) === u.region) && inomTid(k, u.nar, idag));
}

/**
 * Tre förslag totalt, sorterade på tid: tidigaste veckan först, och inom veckan kortast restid.
 * En kursgård per vecka i första hand. Finns färre än tre veckor får en vecka ha två.
 * Restiden filtrerar bara när besökaren angett utgångsort och maxtid.
 */
export function topp3(kurser: Kurs[], u: Urval, idag = new Date()): Kurs[] {
  const lediga = kurser.filter((k) => k.status === "L" && inomTid(k, u.nar, idag));
  const inomRestid = (k: Kurs) => {
    if (!u.fran || !u.restid) return true;
    const m = restidMin(k, u.fran);
    return m === null || m <= u.restid;
  };
  const kandidater = lediga.filter(inomRestid);
  const rt = (k: Kurs) => restidMin(k, u.fran) ?? 0;
  const sorterad = [...kandidater].sort((a, b) => a.start.localeCompare(b.start) || rt(a) - rt(b) || a.totalpris - b.totalpris);
  const perVecka = new Map<string, Kurs[]>();
  for (const k of sorterad) { if (!perVecka.has(k.start)) perVecka.set(k.start, []); perVecka.get(k.start)!.push(k); }
  const ut: Kurs[] = [];
  for (const ks of perVecka.values()) { if (ut.length < 3) ut.push(ks[0]); }
  if (ut.length < 3) {
    for (const ks of perVecka.values()) { if (ut.length < 3 && ks[1]) ut.push(ks[1]); }
  }
  return ut.sort((a, b) => a.start.localeCompare(b.start) || rt(a) - rt(b));
}

/** Antal lediga kurstillfällen som matchar tid och restid. */
export function antalMatchande(kurser: Kurs[], u: Urval, idag = new Date()): number {
  return kurser.filter((k) => k.status === "L" && inomTid(k, u.nar, idag) && (!u.fran || !u.restid || (restidMin(k, u.fran) ?? 0) <= u.restid)).length;
}

export function varfor(k: Kurs, u: Urval): string {
  const r = restidText(restidMin(k, u.fran), u.fran);
  return r ? `Tidigast lediga vecka, ${r}` : "Tidigast lediga vecka i ditt urval";
}

export function initial(s: string): string {
  return s.replace(/^(Hotel|Hotell)\s+/i, "").charAt(0).toUpperCase();
}

const MAN_KORT = ["jan", "feb", "mars", "apr", "maj", "juni", "juli", "aug", "sep", "okt", "nov", "dec"];
/** Kort datum för listrader, t.ex. "25 till 29 jan" eller "29 mars till 2 apr". */
export function kortPeriod(start: string, slut: string): string {
  const [, m1, d1] = start.split("-").map(Number);
  const [, m2, d2] = slut.split("-").map(Number);
  return m1 === m2 ? `${d1} till ${d2} ${MAN_KORT[m1 - 1]}` : `${d1} ${MAN_KORT[m1 - 1]} till ${d2} ${MAN_KORT[m2 - 1]}`;
}
