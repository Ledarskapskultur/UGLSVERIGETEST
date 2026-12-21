import { anlaggningFor, godkandaBilder, kartlank, type AnlaggningsBild } from "@/data/anlaggningar";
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
          : bild.fotograf && <Fotokredit b={bild} />}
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
              {b.fotograf && <Fotokredit b={b} />}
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

function Fotokredit({ b }: { b: AnlaggningsBild }) {
  return (
    <figcaption className="bildplats__foto">
      Foto: {b.kallaUrl ? <a href={b.kallaUrl} target="_blank" rel="noopener">{b.fotograf}</a> : b.fotograf}
      {b.licens && <>, {b.licensUrl ? <a href={b.licensUrl} target="_blank" rel="noopener">{b.licens}</a> : b.licens}</>}
    </figcaption>
  );
}

/** Liten bild för listraden med alla veckor. */
export function KursgardMini({ kursgard }: { kursgard: string }) {
  const a = anlaggningFor(kursgard);
  const bild = godkandaBilder(a)[0];
  if (!bild) return <span className="vrad__bild" aria-hidden="true">{initial(a?.namn ?? kursgard)}</span>;
  return (
    <span className="vrad__bild" title={bild.fotograf ? `Foto: ${bild.fotograf}${bild.licens ? `, ${bild.licens}` : ""}` : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bild.src.replace("width=1600", "width=330")} alt={bild.alt} loading="lazy" />
    </span>
  );
}

/** Korta taggar som visar skillnaden mellan kursgårdar, t.ex. "Vid havet". */
export function KursgardTaggar({ kursgard, max = 2, extra }: { kursgard: string; max?: number; extra?: string }) {
  const a = anlaggningFor(kursgard);
  const taggar = [...(extra ? [extra] : []), ...(a?.kannetecken ?? [])].slice(0, max + (extra ? 1 : 0));
  if (!taggar.length) return null;
  return <span className="taggar">{taggar.map((t) => <span key={t} className={`tagg${t === extra ? " tagg--pris" : ""}`}>{t}</span>)}</span>;
}
