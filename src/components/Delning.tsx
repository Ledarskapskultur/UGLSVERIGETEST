"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

type Props = {
  /** Sökväg som delas, t.ex. /vecka/2027-02-01-lovik */
  path: string;
  /** Text som följer med där kanalen tillåter det */
  text: string;
  /** Var på sajten delningen gjordes, för statistiken */
  plats: string;
};

function lank(path: string, kanal: string, plats: string) {
  const u = new URL(path, SITE.url);
  u.searchParams.set("utm_source", kanal);
  u.searchParams.set("utm_medium", "delning");
  u.searchParams.set("utm_campaign", plats);
  return u.toString();
}

export function Delning({ path, text, plats }: Props) {
  const [kopierad, setKopierad] = useState(false);
  const l = (k: string) => encodeURIComponent(lank(path, k, plats));
  const t = encodeURIComponent(text);
  const kanaler = [
    { namn: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${l("linkedin")}` },
    { namn: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${l("facebook")}` },
    { namn: "WhatsApp", href: `https://wa.me/?text=${t}%20${l("whatsapp")}` },
    { namn: "Sms", href: `sms:?&body=${t}%20${l("sms")}` },
    { namn: "Mejl", href: `mailto:?subject=${encodeURIComponent("Tips: UGL")}&body=${t}%0A%0A${l("mejl")}` },
  ];
  async function kopiera() {
    try { await navigator.clipboard.writeText(lank(path, "kopierad", plats)); setKopierad(true); } catch { setKopierad(false); }
  }
  return (
    <div className="dela">
      {kanaler.map((k) => (
        <a key={k.namn} className="dela__k" href={k.href} target={k.href.startsWith("http") ? "_blank" : undefined} rel="noopener">{k.namn}</a>
      ))}
      <button type="button" className="dela__k" onClick={kopiera} aria-live="polite">{kopierad ? "Länken är kopierad" : "Kopiera länk"}</button>
    </div>
  );
}
