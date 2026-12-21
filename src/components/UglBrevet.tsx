"use client";
import { useState } from "react";
import { GUIDE_REGIONER } from "@/lib/region";

type Props = { id: string; region?: string; kompakt?: boolean; rubrik?: string };

export function UglBrevet({ id, region, kompakt, rubrik }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function skicka(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = { typ: "nyhetsbrev", lista: "UGL-brevet", sida: window.location.pathname };
    fd.forEach((v, k) => { data[k] = String(v); });
    if (region && !data.region) data.region = region;
    try {
      const r = await fetch("/api/kontakt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "ok" : "err");
    } catch { setState("err"); }
  }
  if (state === "ok") return <p className="ok-ruta" role="status">Tack. Första UGL-brevet kommer i början av nästa månad.</p>;
  if (kompakt) {
    return (
      <form className="nl-kompakt" onSubmit={skicka}>
        <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className="vh" htmlFor={`${id}-epost`}>Mejladress</label>
        <input id={`${id}-epost`} type="email" name="epost" placeholder="Din mejladress" required autoComplete="email" />
        <input type="hidden" name="samtycke" value="ja" />
        <button className="knapp knapp--mork" type="submit" disabled={state === "sending"}>{state === "sending" ? "Skickar" : "Prenumerera"}</button>
        {state === "err" && <p className="fel" role="alert">Det gick inte att skicka. Försök igen eller mejla oss.</p>}
      </form>
    );
  }
  return (
    <form className="nl" onSubmit={skicka} aria-label={rubrik ?? "Prenumerera på UGL-brevet"}>
      <input className="hp" type="text" name="webbplats" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="falt"><label htmlFor={`${id}-epost`}>Mejladress</label><input id={`${id}-epost`} type="email" name="epost" required autoComplete="email" /></div>
      <div className="nl__rad">
        <div className="falt"><label htmlFor={`${id}-region`}>Var vill du gå?</label>
          <select id={`${id}-region`} name="region" defaultValue={region ?? "Hela Sverige"}><option>Hela Sverige</option>{GUIDE_REGIONER.map((r) => <option key={r.id} value={r.id}>{r.namn}</option>)}</select></div>
        <div className="falt"><label htmlFor={`${id}-nar`}>När ungefär?</label>
          <select id={`${id}-nar`} name="nar" defaultValue="Inom ett halvår"><option>Inom ett halvår</option><option>Under året</option><option>Vet inte än</option></select></div>
      </div>
      <label className="kryss"><input type="checkbox" name="samtycke" value="ja" required /> Jag vill få UGL-brevet. Jag kan avsluta när jag vill.</label>
      <button className="knapp knapp--mork knapp--bred" type="submit" disabled={state === "sending"}>{state === "sending" ? "Skickar" : "Prenumerera"}</button>
      {state === "err" && <p className="fel" role="alert">Det gick inte att skicka. Försök igen eller mejla oss.</p>}
    </form>
  );
}
