import type { Kurs } from "@/data/kurser";
import { anlaggningFor } from "@/data/anlaggningar";

/** Orter man kan utgå från. Ungefärligt centrum. */
export const UTGANGSORTER: { namn: string; lat: number; lng: number }[] = [
  { namn: "Stockholm", lat: 59.33, lng: 18.07 },
  { namn: "Uppsala", lat: 59.86, lng: 17.64 },
  { namn: "Västerås", lat: 59.61, lng: 16.55 },
  { namn: "Örebro", lat: 59.27, lng: 15.21 },
  { namn: "Eskilstuna", lat: 59.37, lng: 16.51 },
  { namn: "Norrköping", lat: 58.59, lng: 16.18 },
  { namn: "Linköping", lat: 58.41, lng: 15.62 },
  { namn: "Jönköping", lat: 57.78, lng: 14.16 },
  { namn: "Göteborg", lat: 57.71, lng: 11.97 },
  { namn: "Borås", lat: 57.72, lng: 12.94 },
  { namn: "Halmstad", lat: 56.67, lng: 12.86 },
  { namn: "Helsingborg", lat: 56.05, lng: 12.69 },
  { namn: "Malmö", lat: 55.60, lng: 13.00 },
  { namn: "Lund", lat: 55.70, lng: 13.19 },
  { namn: "Kristianstad", lat: 56.03, lng: 14.16 },
  { namn: "Växjö", lat: 56.88, lng: 14.81 },
  { namn: "Kalmar", lat: 56.66, lng: 16.36 },
  { namn: "Karlstad", lat: 59.38, lng: 13.50 },
  { namn: "Gävle", lat: 60.67, lng: 17.14 },
  { namn: "Falun", lat: 60.61, lng: 15.63 },
  { namn: "Sundsvall", lat: 62.39, lng: 17.31 },
  { namn: "Östersund", lat: 63.18, lng: 14.64 },
  { namn: "Umeå", lat: 63.83, lng: 20.26 },
  { namn: "Luleå", lat: 65.58, lng: 22.15 },
];

export const RESTID_VAL: { min: number; namn: string; text: string }[] = [
  { min: 60, namn: "Upp till 1 timme", text: "Kort resa" },
  { min: 120, namn: "Upp till 2 timmar", text: "Fler kursgårdar att välja på" },
  { min: 240, namn: "Upp till 4 timmar", text: "En längre resa går bra" },
  { min: 0, namn: "Spelar ingen roll", text: "Hela Sverige" },
];

function avstandKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const d = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(d));
}

/** Ungefärlig restid med bil i minuter: fågelvägen × 1,25 i snitt 80 km/h, minst 15 minuter. */
export function restidMin(kurs: Kurs, fran: string | undefined): number | null {
  const o = UTGANGSORTER.find((x) => x.namn === fran);
  const a = anlaggningFor(kurs.kursgard);
  if (!o || !a) return null;
  const min = (avstandKm(o, a) * 1.25) / 80 * 60;
  return Math.max(15, Math.round(min / 15) * 15);
}

export function restidText(min: number | null, fran?: string): string {
  if (min === null) return "";
  const t = min < 60 ? `${min} min` : `${String(Math.round((min / 60) * 2) / 2).replace(".", ",")} tim`;
  return `ca ${t}${fran ? ` från ${fran}` : ""}`;
}

/** Matchar stadsnamn från IP-uppslaget mot listan, utan hänsyn till å, ä, ö. */
export function hittaOrt(stad: string | undefined): string | undefined {
  if (!stad) return undefined;
  const n = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return UTGANGSORTER.find((o) => n(o.namn) === n(stad))?.namn;
}
