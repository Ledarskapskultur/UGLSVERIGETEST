import { anlaggningFor, godkandaBilder, kartlank } from "@/data/anlaggningar";
import { initial } from "@/lib/urval";

/** Huvudbild för en kursgård. Visar platshållare tills en bild med tillstånd finns. */
export function KursgardBild({ kursgard, hojd, rund = true }: { kursgard: string; hojd?: number; rund?: boolean }) {
  const a = anlaggningFor(kursgard);
  const bild = godkandaBilder(a)[0];
  const stil: React.CSSProperties = { ...(hojd ? { height: hojd, aspectRatio: "auto" } : {}), ...(rund ? {} : { borderRadius: 0 }) };
  if (bild) {
    return (
      <figure className="bildplats" style={stil}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bild.src} alt={bild.alt} loading="lazy" />
        {bild.exempel
          ? <figcaption className="bildplats__foto">Exempelbild</figcaption>
          : bild.fotograf && <figcaption className="bildplats__foto">Foto: {bild.fotograf}</figcaption>}
      </figure>
    );
  }
  return <div className="bildplats" style={stil} aria-hidden="true">{initial(a?.namn ?? kursgard)}</div>;
}

/** Fakta om kursgården: miljö, kännetecken, galleri och länk. */
export function KursgardInfo({ kursgard }: { kursgard: string }) {
  const a = anlaggningFor(kursgard);
  if (!a) return null;
  const bilder = godkandaBilder(a);
  return (
    <div className="kgard">
      {bilder.length > 1 && (
        <div className="kgard__galleri">
          {bilder.slice(1, 4).map((b) => (
            <figure key={b.src} className="bildplats">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} alt={b.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      )}
      <p>{a.miljo}</p>
      <ul className="kgard__tags">{a.kannetecken.map((k) => <li key={k}>{k}</li>)}</ul>
      <p className="kgard__lankar">
        {a.webbplats
          ? <a className="textlank" href={a.webbplats} target="_blank" rel="noopener">Kursgårdens webbplats</a>
          : null}
        <a className="textlank" href={kartlank(a)} target="_blank" rel="noopener">Visa på karta</a>
      </p>
    </div>
  );
}
