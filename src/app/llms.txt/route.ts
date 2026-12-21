import { kommande, formatKr, formatPeriod, ORTER } from "@/data/kurser";
import { FAQ } from "@/data/innehall";
import { SITE, absUrl } from "@/lib/site";

export const revalidate = 86400;

export function GET() {
  const k = kommande();
  const lediga = k.filter((x) => x.status === "L");
  const min = Math.min(...k.map((x) => x.totalpris));
  const max = Math.max(...k.map((x) => x.totalpris));
  const txt = `# ${SITE.name}

> ${SITE.name} samlar öppna kursveckor i UGL, Utveckling av grupp och ledare, på kursgårdar i hela Sverige. UGL är Försvarshögskolans femdagarskurs i grupputveckling och ledarskap. Alla handledare är certifierade av Försvarshögskolan.

## Snabbfakta
- Kurs: UGL, Utveckling av grupp och ledare (Försvarshögskolans koncept, getts sedan 1981)
- Längd: fem sammanhängande dagar med internat, 48 utbildningstimmar
- Grupp: 8 till 12 deltagare som inte känner varandra, två certifierade handledare
- Kommande veckor: ${k.length} (${lediga.length} med lediga platser)
- Totalpris: ${formatKr(min)} till ${formatKr(max)} exkl. moms, beroende på kursgård
- Kursorter: ${ORTER.map((o) => o.namn).join(", ")}
- Drivs av: ${SITE.company} (org.nr ${SITE.orgnr}), ${SITE.address.city}. Kontakt: ${SITE.email}, ${SITE.phone}

## Viktiga sidor
- [Kursveckor och bokning](${absUrl("/kurser")})
- [Vad är UGL?](${absUrl("/vad-ar-ugl")})
- [Forskning om UGL](${absUrl("/forskning")})
- [För organisationer](${absUrl("/for-organisationer")})
- [Vanliga frågor](${absUrl("/fragor-och-svar")})

## Närmaste lediga veckor
${lediga.slice(0, 12).map((x) => `- Vecka ${x.vecka}, ${formatPeriod(x.start, x.slut)}: ${x.kursgard}, ${x.ort}, ${formatKr(x.totalpris)} exkl. moms (${absUrl(`/vecka/${x.id}`)})`).join("\n")}

## Vanliga frågor
${FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
