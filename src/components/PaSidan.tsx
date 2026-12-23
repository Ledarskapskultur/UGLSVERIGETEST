"use client";

import { useEffect, useState } from "react";

/** Innehållsförteckning för guider. Följer med på dator, fälls ut på mobil. */
export function PaSidan({ delar }: { delar: [string, string][] }) {
  const [aktiv, setAktiv] = useState(delar[0][0]);

  useEffect(() => {
    let vantar = false;
    const mat = () => {
      vantar = false;
      let nu = delar[0][0];
      for (const [id] of delar) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) nu = id;
      }
      setAktiv(nu);
    };
    const skroll = () => { if (!vantar) { vantar = true; requestAnimationFrame(mat); } };
    mat();
    window.addEventListener("scroll", skroll, { passive: true });
    return () => window.removeEventListener("scroll", skroll);
  }, [delar]);

  const lista = (
    <ol>
      {delar.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={aktiv === id ? "true" : undefined}>{t}</a></li>)}
    </ol>
  );
  return (
    <>
      <nav className="pg-toc" aria-label="På sidan"><b>På sidan</b>{lista}</nav>
      <details className="pg-tocm"><summary>På sidan</summary>{lista}</details>
    </>
  );
}
