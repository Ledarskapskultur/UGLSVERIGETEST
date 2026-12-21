/**
 * Anläggningsdatabas: kursgårdarna där UGL-veckorna hålls.
 *
 * Bilder visas på sajten först när `tillstand` är "ja". Lägg bildfilen i
 * public/anlaggningar/<slug>/ och fyll i fotograf och källa. Kursdatan kopplas
 * hit via fältet `kursdataNamn`, som måste stämma med kursgårdens namn i kurser.ts.
 *
 * Tänkt att flyttas till en riktig databas (t.ex. Supabase) med samma fält.
 */

export type Tillstand = "ja" | "begart" | "nej";

export type AnlaggningsBild = {
  /** Sökväg under /public, t.ex. /anlaggningar/lovik/utsikt.jpg */
  src: string;
  alt: string;
  fotograf?: string;
  /** Var bilden kommer ifrån: pressbank, mejl från anläggningen, egen bild */
  kalla: string;
  tillstand: Tillstand;
  /** När tillståndet gavs, ÅÅÅÅ-MM-DD */
  datum?: string;
  /** Illustration som bara visar hur det ser ut. Ska bort före lansering. */
  exempel?: boolean;
  /** Licens för fritt licensierade bilder, t.ex. CC BY-SA 3.0 */
  licens?: string;
  licensUrl?: string;
  /** Länk till bildens källa, krävs för CC-licenser */
  kallaUrl?: string;
};

const CC = {
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/deed.sv",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.sv",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/deed.sv",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/deed.sv",
} as const;

/** Bild från Wikimedia Commons. Visas med fotograf, licens och länk till källan. */
function commons(fil: string, alt: string, fotograf: string, licens: keyof typeof CC): AnlaggningsBild {
  const namn = fil.replace(/ /g, "_");
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(namn)}?width=1600`,
    alt, fotograf, licens, licensUrl: CC[licens],
    kalla: "Wikimedia Commons",
    kallaUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(namn)}`,
    tillstand: "ja",
  };
}


export type Anlaggning = {
  slug: string;
  kursdataNamn: string;
  namn: string;
  ort: string;
  /** Ungefärligt läge, används för att räkna restid */
  lat: number;
  lng: number;
  adress?: string;
  /** Endast kontrollerade adresser. Saknas den visas en kartlänk i stället. */
  webbplats?: string;
  /** Kort beskrivning med egna ord, en till två meningar */
  miljo: string;
  kannetecken: string[];
  bilder: AnlaggningsBild[];
  /** Status för förfrågan om bilder */
  bildforfragan: "ej-skickad" | "skickad" | "klar";
  anteckning?: string;
};

export const ANLAGGNINGAR: Anlaggning[] = [
  { slug: "lovik", kursdataNamn: "Lovik", namn: "Lovik", ort: "Lidingö", lat: 59.373, lng: 18.17, adress: "Loviksvägen 1, 181 90 Lidingö", webbplats: "https://www.lovik.se", miljo: "Hotell och kursgård på Lidingö med närhet till vatten och natur, en kort resa från Stockholms centrum.", kannetecken: ["Nära Stockholm", "Vid vattnet", "Internat"], bilder: [commons("Lusthus Lovik Lidingö.JPG", "Lusthus på en bergknalle i trädgården på Lovik", "Lidingo", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
  { slug: "skogshem-wijk", kursdataNamn: "Skogshem & Wijk", namn: "Skogshem & Wijk", ort: "Lidingö", lat: 59.352, lng: 18.24, adress: "Hustegavägen 1, 181 90 Lidingö", webbplats: "https://skogshem-wijk.com", miljo: "Två kursgårdar ritade av Anders Tengbom på Elfvikslandet, byggda för utbildning och omgivna av tallskog med utsikt över skärgården.", kannetecken: ["Byggd för kurser", "Havsutsikt", "Svanenmärkt"], bilder: [commons("Wijk och Skogshem 2008.jpg", "Wijk och Skogshem på Lidingö", "Holger Ellgaard", "CC BY-SA 3.0"), commons("Anders Tengbom Skogshem 2008.jpg", "Skogshem på Lidingö, ritat av Anders Tengbom", "Holger Ellgaard", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
  { slug: "boson", kursdataNamn: "Bosön Mästarvillan", namn: "Bosön Mästarvillan", ort: "Lidingö", lat: 59.372, lng: 18.19, miljo: "Mästarvillan ligger på Bosön, idrottens kurs- och konferensanläggning på Lidingö, med vatten och natur runt om.", kannetecken: ["Idrottsmiljö", "Nära Stockholm", "Vid vattnet"], bilder: [commons("Idrottshuset, Bosön, Lidingö, juli 2021b.jpg", "Idrottshuset på Bosön, Lidingö", "Holger Ellgaard", "CC BY-SA 4.0"), commons("Bosö Hamnväg, juli 2021.jpg", "Bosö hamnväg på Bosön", "Holger Ellgaard", "CC BY-SA 4.0")], bildforfragan: "ej-skickad" },
  { slug: "hagastrand", kursdataNamn: "Hagastrand", namn: "Hagastrand", ort: "Solna", lat: 59.362, lng: 18.04, adress: "Frösundaviks allé 15, 169 03 Solna", webbplats: "https://www.marriott.com/en-us/hotels/storp-hagastrand-autograph-collection/overview", miljo: "Spahotell vid Brunnsviken intill Hagaparken, nyrenoverat och nära Stockholms innerstad.", kannetecken: ["Vid Brunnsviken", "Spa", "Nära stan"], bilder: [commons("HAGAPARKEN.jpg", "Hagaparken vid Brunnsviken, intill Hagastrand", "Yanni Greken", "CC BY-SA 4.0")], bildforfragan: "ej-skickad", anteckning: "Del av Marriott (Autograph Collection). Fråga hotellet eller Marriotts mediabank." },
  { slug: "hotel-j", kursdataNamn: "Hotel J", namn: "Hotel J", ort: "Nacka Strand", lat: 59.318, lng: 18.16, adress: "Ellensviksvägen 1, Nacka Strand", miljo: "Hotell vid vattnet i Nacka Strand med båt till Stockholms centrum och skärgårdskänsla.", kannetecken: ["Vid vattnet", "Båt till stan"], bilder: [commons("Nacka strand 2012.jpg", "Strandpromenaden i Nacka Strand", "Arild Vågen", "CC BY-SA 3.0")], bildforfragan: "ej-skickad", anteckning: "Del av Marriott (Design Hotels)." },
  { slug: "lejondals-slott", kursdataNamn: "Lejondals Slott", namn: "Lejondals Slott", ort: "Bro", lat: 59.525, lng: 17.674, adress: "Lejondals allé 6, 197 34 Bro", webbplats: "https://www.lejondalsslott.se", miljo: "Slott från 1892 vid Lejondalssjön utanför Bro, omgivet av skog och orörd natur.", kannetecken: ["Slottsmiljö", "Vid sjön"], bilder: [commons("Lejondals slott, 2018c.jpg", "Lejondals slott", "Holger Ellgaard", "CC BY-SA 4.0"), commons("Lejondals slott, 2018b.jpg", "Lejondals slott", "Holger Ellgaard", "CC BY-SA 4.0"), commons("Lejondals slott, 2018d.jpg", "Lejondals slott", "Holger Ellgaard", "CC BY-SA 4.0")], bildforfragan: "ej-skickad" },
  { slug: "nasby-slott", kursdataNamn: "Näsby slott", namn: "Näsby slott", ort: "Täby", lat: 59.43, lng: 18.09, adress: "Djursholmsvägen 30, 183 52 Täby", webbplats: "https://www.nasbyslott.se", miljo: "Slott från 1600-talet vid Näsbyviken i Täby, med slottspark och 14 mötesrum.", kannetecken: ["Slottsmiljö", "Vid vattnet", "Svanenmärkt"], bilder: [commons("Näsby slott Uppland.jpg", "Näsby slott i Täby", "Udo Schröter", "CC BY-SA 3.0"), commons("Näsby parksida.jpg", "Näsby slott sett från parken", "Udo Schröter", "CC BY-SA 3.0"), commons("Näsby slott 110917.jpg", "Näsby slott", "Udo Schröter", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
  { slug: "skevik", kursdataNamn: "Skevik", namn: "Skeviks gård", ort: "Värmdö", lat: 59.32, lng: 18.39, webbplats: "https://www.skevik.se", miljo: "Röda trähus vid havet på Värmdö, en skärgårdsgård med lugn miljö nära Gustavsberg.", kannetecken: ["Skärgård", "Vid havet"], bilder: [commons("Skeviks naturreservat 1.jpg", "Skeviks naturreservat på Värmdö", "Niklas Henriksson", "CC BY-SA 4.0")], bildforfragan: "ej-skickad" },
  { slug: "fagelbro-sateri", kursdataNamn: "Fågelbro Säteri", namn: "Fågelbro Säteri", ort: "Värmdö", lat: 59.27, lng: 18.66, adress: "Fågelbrovägen 20, 139 60 Värmdö", miljo: "Historiskt säteri i Stockholms skärgård med spa, en dryg halvtimme från Stockholm.", kannetecken: ["Skärgård", "Spa", "Herrgårdsmiljö"], bilder: [commons("Fagelbro sateri.JPG", "Fågelbro säteri på Värmdö", "Udo Schröter", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
  { slug: "tyleback", kursdataNamn: "Tylebäck", namn: "Tylebäck Hotell & Konferens", ort: "Halmstad", lat: 56.645, lng: 12.735, adress: "Kungsvägen 1, 302 70 Halmstad", miljo: "Hotell i strandskogen mellan Tylösand och Frösakull, en kort promenad från havet.", kannetecken: ["Vid havet", "Strandskog", "Spa"], bilder: [commons("Tylösands strand.jpg", "Tylösands strand, en kort promenad från Tylebäck", "Henrik Sendelbach", "CC BY-SA 3.0")], bildforfragan: "ej-skickad", anteckning: "Del av Best Western (BW Signature Collection)." },
  { slug: "ringenas", kursdataNamn: "Ringenäs", namn: "Ringenäs Hotell & Konferens", ort: "Halmstad", lat: 56.69, lng: 12.71, adress: "Strandlida 469, 305 91 Halmstad", miljo: "Hotell vid Ringenäs golfbana nära Tylösand, med utsikt mot Kattegatt.", kannetecken: ["Vid havet", "Golf"], bilder: [commons("Ringenäs GK.jpg", "Utsikt över Kattegatt från Ringenäs", "Pljungkv", "CC BY-SA 4.0")], bildforfragan: "ej-skickad" },
  { slug: "sundsgarden", kursdataNamn: "Sundsgården Hotell & Konferens", namn: "Sundsgården Hotell & Konferens", ort: "Helsingborg", lat: 56.0, lng: 12.74, adress: "Örbyvägen 10, 255 92 Helsingborg", miljo: "Kursgård vid Öresund söder om Helsingborg, med stranden nära och buss in till stan.", kannetecken: ["Vid havet", "Nära Helsingborg"], bilder: [commons("Helsingborg, Sundsgårdens folkhögskola.jpg", "Byggnaderna på Sundsgården i Helsingborg", "Kigsz", "CC BY-SA 4.0"), commons("Strand på Råå.jpg", "Stranden vid Råå, nära Sundsgården", "Jerosander", "CC BY-SA 4.0")], bildforfragan: "ej-skickad" },
  { slug: "bykrogen", kursdataNamn: "Bykrogen", namn: "Bykrogen", ort: "Kristianstad", lat: 56.1, lng: 14.2, adress: "Arkelstorpsvägen 79, 291 94 Kristianstad", miljo: "Ombyggd stärkelsefabrik i Österslöv norr om Kristianstad, känd för sin mat, nära Råbelövssjön.", kannetecken: ["Lantlig miljö", "Mat i fokus"], bilder: [commons("Österslövs kyrka, mars 2014.jpg", "Österslövs kyrka i byn där Bykrogen ligger", "Jorchr", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
  { slug: "gottskar", kursdataNamn: "Gottskär Hotell", namn: "Gottskär Hotell", ort: "Onsala", lat: 57.385, lng: 11.93, adress: "Landstormsvägen 31, 439 94 Onsala", miljo: "Familjedrivet hotell vid havet på Onsalahalvön, söder om Göteborg.", kannetecken: ["Vid havet", "Familjedrivet"], bilder: [commons("Gottskärs hamn 2009.jpg", "Gottskärs hamn på Onsalahalvön", "Green Yoshi", "CC BY 3.0")], bildforfragan: "ej-skickad" },
  { slug: "hallsnas", kursdataNamn: "Hällsnäs Hotell & Konferens", namn: "Hällsnäs Hotell & Konferens", ort: "Mölnlycke", lat: 57.66, lng: 12.2, adress: "Långenäs 150, 435 35 Mölnlycke", webbplats: "https://www.hallsnas.se", miljo: "Herrgård från tidigt 1900-tal vid Landvettersjön, en kvart från Göteborg.", kannetecken: ["Herrgårdsmiljö", "Vid sjön", "Nära flyget"], bilder: [commons("Landvettersjön in the afternoon.jpg", "Landvettersjön, där Hällsnäs ligger", "Mart de Groot", "CC BY 4.0")], bildforfragan: "ej-skickad" },
  { slug: "bjorkhaga", kursdataNamn: "Mullsjö", namn: "Björkhaga Hotell & Konferens", ort: "Mullsjö", lat: 57.915, lng: 13.88, adress: "Bosebygdsvägen 13, 565 31 Mullsjö", miljo: "Hotell i grönskan i Mullsjö med inomhuspool, nära tåget och en halvtimme från Jönköping.", kannetecken: ["Grönt läge", "Pool", "Nära tåget"], bilder: [], bildforfragan: "ej-skickad" },
  { slug: "soraker", kursdataNamn: "Söråkers Herrgård", namn: "Söråkers Herrgård", ort: "Timrå", lat: 62.5, lng: 17.5, adress: "Rigstavägen 15, Söråker", miljo: "Herrgård med en av Norrlands vackraste parker, mellan Sundsvall och Härnösand och nära flygplatsen.", kannetecken: ["Herrgårdsmiljö", "Park", "Nära flyget"], bilder: [commons("Söråkers herrgård 01.jpg", "Söråkers herrgård", "Henrik Sendelbach", "CC BY-SA 3.0"), commons("Söråkers herrgård 02.jpg", "Söråkers herrgård", "Henrik Sendelbach", "CC BY-SA 3.0")], bildforfragan: "ej-skickad" },
];

export function anlaggningFor(kursgard: string): Anlaggning | undefined {
  return ANLAGGNINGAR.find((a) => a.kursdataNamn === kursgard);
}

export function godkandaBilder(a: Anlaggning | undefined): AnlaggningsBild[] {
  return a ? a.bilder.filter((b) => b.tillstand === "ja") : [];
}

export function kartlank(a: Anlaggning): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.namn}, ${a.adress ?? a.ort}`)}`;
}
