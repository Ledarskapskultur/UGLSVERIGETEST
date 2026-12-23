"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/kurser", label: "Kursveckor" },
  { href: "/vad-ar-ugl", label: "Vad är UGL?" },
  { href: "/for-organisationer", label: "För organisationer" },
  { href: "/om-oss", label: "Om oss" },
];

/** Sidor som börjar med en bild över hela bredden. Där ligger sidhuvudet på bilden. */
const PA_BILD = ["/vad-ar-ugl"];

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const paBild = PA_BILD.includes(path);
  return (
    <header className={`hd2${paBild ? " hd2--bild" : ""}`}>
      <div className="hd2__in">
        <Logo ljus={paBild} />
        <nav className="hd2__nav" aria-label="Huvudmeny">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
          ))}
          <Link href="/kontakt" className="hd2__ring">Vi ringer upp dig</Link>
          <Link href="/kurser" className="knapp knapp--mork knapp--sm">Hitta kursvecka</Link>
        </nav>
        <button className="hd2__tg" aria-expanded={open} aria-controls="mobilmeny" onClick={() => setOpen(!open)}>{open ? "Stäng" : "Meny"}</button>
      </div>
      <nav id="mobilmeny" className={`hd2__mob${open ? " is-open" : ""}`} aria-label="Mobilmeny">
        {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
        <Link href="/kontakt" onClick={() => setOpen(false)}>Vi ringer upp dig</Link>
        <Link href="/kurser" className="knapp knapp--mork" onClick={() => setOpen(false)}>Hitta kursvecka</Link>
      </nav>
    </header>
  );
}
