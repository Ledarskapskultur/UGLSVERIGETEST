import Link from "next/link";

type Led = { namn: string; href?: string };

/**
 * Sidhuvud för guider och artiklar. Sökväg, etikett och rubrik ligger på samma
 * plats på alla sidor som använder mallen (måtten styrs i globals.css, .gh).
 */
export function GuideHuvud({ sokvag, etikett, rubrik, forVem, skribent, children, ruta }: {
  sokvag: Led[]; etikett: string; rubrik: string; forVem: string; skribent?: React.ReactNode; children?: React.ReactNode; ruta?: React.ReactNode;
}) {
  return (
    <header className="gh">
      <div className="wrap">
        <nav className="gh__vag" aria-label="Du är här">
          {sokvag.map((l, i) => (
            <span key={l.namn}>{i > 0 && <i aria-hidden="true">/</i>}{l.href ? <Link href={l.href}>{l.namn}</Link> : <span aria-current="page">{l.namn}</span>}</span>
          ))}
        </nav>
        <div className="gh__in">
          <div className="gh__text">
            <span className="gh__etikett">{etikett}</span>
            <h1>{rubrik}</h1>
            <p className="gh__for">{forVem}</p>
            {children}
            {skribent && <p className="gh__skribent">{skribent}</p>}
          </div>
          {ruta && <div className="gh__ruta">{ruta}</div>}
        </div>
      </div>
    </header>
  );
}
