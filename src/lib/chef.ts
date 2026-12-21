import type { Kurs } from "@/data/kurser";
import { formatKr, formatPeriod } from "@/data/kurser";

/** Färdigt mejl till chefen med datum, pris och länk till veckan. */
export function chefMailto(k: Kurs, origin: string) {
  const lank = `${origin}/vecka/${k.id}?utm_source=chef&utm_medium=delning&utm_campaign=chefsmejl`;
  const logi = k.alltIngar ? "kost och logi ingår" : `varav kost och logi ${formatKr(k.logipris)}`;
  const text = `Hej!\n\nJag skulle vilja gå UGL, Utveckling av grupp och ledare, vecka ${k.vecka} (${formatPeriod(k.start, k.slut)}) på ${k.kursgard}.\n\nPris: ${formatKr(k.totalpris)} exkl. moms, ${logi}.\n\nMer om veckan: ${lank}\n\nKan vi prata om det?`;
  return `mailto:?subject=${encodeURIComponent(`UGL vecka ${k.vecka}`)}&body=${encodeURIComponent(text)}`;
}
