"use client";
import { useEffect, useState } from "react";

const NYCKEL = "ugl-sparade-veckor";
const HANDELSE = "ugl-sparade";
export const MAX_SPARADE = 3;

function las(): string[] {
  try { const v = JSON.parse(localStorage.getItem(NYCKEL) || "[]"); return Array.isArray(v) ? v.slice(0, MAX_SPARADE) : []; } catch { return []; }
}
function skriv(ids: string[]) {
  try { localStorage.setItem(NYCKEL, JSON.stringify(ids)); } catch {}
  window.dispatchEvent(new CustomEvent(HANDELSE, { detail: ids }));
}

/** Upp till tre sparade kurstillfällen, sparade i webbläsaren och synkade mellan komponenter. */
export function useSparade() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    setIds(las());
    const upd = () => setIds(las());
    window.addEventListener(HANDELSE, upd);
    window.addEventListener("storage", upd);
    return () => { window.removeEventListener(HANDELSE, upd); window.removeEventListener("storage", upd); };
  }, []);
  return {
    ids,
    sparad: (id: string) => ids.includes(id),
    full: ids.length >= MAX_SPARADE,
    vaxla: (id: string) => {
      const nu = las();
      if (nu.includes(id)) { skriv(nu.filter((x) => x !== id)); return "borttagen" as const; }
      if (nu.length >= MAX_SPARADE) return "full" as const;
      skriv([...nu, id]); return "sparad" as const;
    },
    ta_bort: (id: string) => skriv(las().filter((x) => x !== id)),
    tom: () => skriv([]),
  };
}
