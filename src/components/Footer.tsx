import Link from "next/link";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="ft2">
      <div className="wrap ft2__grid">
        <div className="ft2__om">
          <Logo ljus />
          <p>Alla öppna UGL-veckor i Sverige på ett ställe. UGL, Utveckling av grupp och ledare, ägs av Försvarshögskolan.</p>
        </div>
        <nav aria-label="Kurser">
          <h2>Kurser</h2>
          <ul>
            <li><Link href="/kurser">Kursveckor</Link></li>
            <li><Link href="/ugl">Kursorter</Link></li>
            <li><Link href="/for-organisationer">För organisationer</Link></li>
            <li><Link href="/foretag">UGL i egen regi</Link></li>
            <li><Link href="/kommun">För kommuner och regioner</Link></li>
          </ul>
        </nav>
        <nav aria-label="Om UGL">
          <h2>Om UGL</h2>
          <ul>
            <li><Link href="/vad-ar-ugl">Vad är UGL?</Link></li>
            <li><Link href="/forskning">Forskning</Link></li>
            <li><Link href="/blogg">Blogg</Link></li>
            <li><Link href="/fragor-och-svar">Vanliga frågor</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Kontakt</h2>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a href={`tel:${SITE.phoneIntl}`}>{SITE.phone}</a></li>
            <li><Link href="/villkor">Villkor</Link></li>
            <li><Link href="/integritetspolicy">Integritetspolicy</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap ft2__botten">UGL Sverige drivs av {SITE.company} · org.nr {SITE.orgnr} · {SITE.address.city}</div>
    </footer>
  );
}
