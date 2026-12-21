import type { Kurs } from "@/data/kurser";
import { guideRegion, type GuideRegion } from "./region";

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

export type Urval = { region?: GuideRegion | "alla"; nar?: Nar; viktigast?: Viktigast };

export function filtrera(kurser: Kurs[], u: Urval, idag = new Date()): Kurs[] {
  return kurser.filter((k) => (!u.region || u.region === "alla" || guideRegion(k) === u.region) && inomTid(k, u.nar, idag));
}

/** Tre förslag efter vad besökaren sagt är viktigast. Lediga veckor går före fullbokade. */
export function topp3(kurser: Kurs[], u: Urval, idag = new Date()): Kurs[] {
  const lediga = filtrera(kurser, u, idag).filter((k) => k.status === "L");
  const tid = (a: Kurs, b: Kurs) => a.start.localeCompare(b.start);
  if (u.viktigast === "pris") return [...lediga].sort((a, b) => a.totalpris - b.totalpris || tid(a, b)).slice(0, 3);
  if (u.viktigast === "handledare") return lediga.filter((k) => k.handledare.length > 0).sort(tid).slice(0, 3);
  if (u.viktigast === "plats") {
    const sedda = new Set<string>();
    const ut: Kurs[] = [];
    for (const k of [...lediga].sort(tid)) {
      if (sedda.has(k.kursgard)) continue;
      sedda.add(k.kursgard);
      ut.push(k);
      if (ut.length === 3) break;
    }
    return ut;
  }
  return [...lediga].sort(tid).slice(0, 3);
}

export function varfor(k: Kurs, u: Urval): string {
  if (u.viktigast === "pris") return "Bland de lägsta priserna i ditt urval";
  if (u.viktigast === "plats") return `Kursgård: ${k.kursgard}`;
  if (u.viktigast === "handledare") return `Handledare: ${k.handledare.join(" och ")}`;
  return "Tidigast lediga vecka i ditt urval";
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
