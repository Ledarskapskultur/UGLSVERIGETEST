import type { Kurs } from "@/data/kurser";

/** Grova regioner som används i guiden och i UGL-brevet. */
export type GuideRegion = "Stockholm" | "Väst" | "Syd" | "Mitt" | "Norr";

export const GUIDE_REGIONER: { id: GuideRegion; namn: string; text: string }[] = [
  { id: "Stockholm", namn: "Stockholm", text: "Lovik, Hagastrand, Lidingö, Värmdö" },
  { id: "Väst", namn: "Västkusten", text: "Göteborg, Halmstad, Mölnlycke" },
  { id: "Syd", namn: "Skåne", text: "Helsingborg, Kristianstad" },
  { id: "Mitt", namn: "Mellansverige", text: "Mullsjö utanför Jönköping" },
  { id: "Norr", namn: "Norrland", text: "Söråkers Herrgård, Sundsvall" },
];

/** Kursdatans län till guidens region. */
export function guideRegion(k: Pick<Kurs, "region">): GuideRegion {
  switch (k.region) {
    case "Stockholm": return "Stockholm";
    case "Halland":
    case "Västra Götaland": return "Väst";
    case "Skåne": return "Syd";
    case "Västernorrland": return "Norr";
    default: return "Mitt";
  }
}

/** Länskod (ISO 3166-2:SE utan landsprefix) från IP-läget till närmaste region med kurser. */
const LAN: Record<string, GuideRegion> = {
  AB: "Stockholm", C: "Stockholm", D: "Stockholm", U: "Stockholm", I: "Stockholm",
  O: "Väst", N: "Väst", S: "Väst",
  M: "Syd", K: "Syd", G: "Syd", H: "Syd",
  F: "Mitt", E: "Mitt", T: "Mitt", W: "Mitt",
  X: "Norr", Y: "Norr", Z: "Norr", AC: "Norr", BD: "Norr",
};

export function regionFranLan(kod: string | null | undefined): GuideRegion | null {
  if (!kod) return null;
  const k = kod.toUpperCase().replace(/^SE-/, "");
  return LAN[k] ?? null;
}

export function regionNamn(id: GuideRegion | "Alla"): string {
  if (id === "Alla") return "hela Sverige";
  return GUIDE_REGIONER.find((r) => r.id === id)?.namn ?? id;
}
