import { NextResponse } from "next/server";
import { KURSER, formatKr, formatPeriod } from "@/data/kurser";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

/**
 * Tar emot alla formulär på sajten (boka, reservation, komplettering, sparade, intresse, bevaka, ring, nyhetsbrev, foretag, kommun, omdome).
 * - Skickar vidare till FORM_WEBHOOK_URL om den finns (t.ex. Make, Zapier, Supabase edge function).
 * - Mejlar via Resend om RESEND_API_KEY finns.
 * - Loggar alltid till serverloggen så att inget försvinner medan integrationerna sätts upp.
 */
export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honungsfälla mot bottar: fältet "webbplats" är dolt och ska vara tomt.
  if (data.webbplats) return NextResponse.json({ ok: true });

  const typ = String(data.typ || "okand");
  const epost = String(data.epost || "");
  if (!epost || !epost.includes("@")) return NextResponse.json({ ok: false, fel: "epost" }, { status: 400 });

  const payload = { ...data, mottaget: new Date().toISOString(), kalla: SITE.url };
  console.log("[formular]", JSON.stringify(payload));

  const jobs: Promise<unknown>[] = [];

  if (process.env.FORM_WEBHOOK_URL) {
    jobs.push(
      fetch(process.env.FORM_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch((e) => console.error("webhook", e))
    );
  }

  if (process.env.RESEND_API_KEY) {
    const to = process.env.FORM_TO_EMAIL || SITE.email;
    const from = process.env.FORM_FROM_EMAIL || `UGL Sverige <noreply@${new URL(SITE.url).hostname.replace(/^www\./, "")}>`;
    const rows = Object.entries(payload).map(([k, v]) => `<tr><td style="padding:4px 8px;color:#666">${k}</td><td style="padding:4px 8px">${escapeHtml(String(v))}</td></tr>`).join("");
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: epost, subject: `[UGL Sverige] ${typ}: ${data.namn || epost}`, html: `<table>${rows}</table>` }),
      }).catch((e) => console.error("resend", e))
    );
  }

  // Sparade veckor: mejla listan till besökaren med en reservera-knapp per vecka.
  if (typ === "sparade" && process.env.RESEND_API_KEY) {
    const from = process.env.FORM_FROM_EMAIL || `UGL Sverige <noreply@${new URL(SITE.url).hostname.replace(/^www\./, "")}>`;
    const bas = new URL(req.url).origin;
    const lista = String(data.kurser || "").split(",").map((id) => KURSER.find((k) => k.id === id)).filter((k): k is (typeof KURSER)[number] => !!k).slice(0, 3);
    if (lista.length) {
      const rader = lista.map((k) => `<tr><td style="padding:12px 0;border-bottom:1px solid #E4E0D8"><b>Vecka ${k.vecka}, ${escapeHtml(formatPeriod(k.start, k.slut))}</b><br>${escapeHtml(k.kursgard)}, ${escapeHtml(k.ort)}<br>${escapeHtml(formatKr(k.totalpris))} exkl. moms</td><td style="padding:12px 0 12px 16px;border-bottom:1px solid #E4E0D8;text-align:right"><a href="${bas}/boka?kurs=${encodeURIComponent(k.id)}&utm_source=sparade&utm_medium=mejl" style="background:#17191B;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;white-space:nowrap">Reservera</a></td></tr>`).join("");
      const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#17191B;max-width:560px">
<p>Hej!</p><p>Här är UGL-veckorna du sparade. Reservera den som passar, det är kostnadsfritt och fakturauppgifterna fyller du i efteråt.</p>
<table style="width:100%;border-collapse:collapse">${rader}</table>
<p>Behöver du stämma av med din chef först? Vidarebefordra det här mejlet.</p>
<p>Frågor? Svara på mejlet eller ring ${SITE.phone}.</p><p>Vänliga hälsningar<br>UGL Sverige</p></div>`;
      jobs.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: epost, reply_to: process.env.FORM_TO_EMAIL || SITE.email, subject: "Dina sparade UGL-veckor", html }),
        }).catch((e) => console.error("resend sparade", e))
      );
    }
  }

  // Reservation: mejla deltagaren en länk där fakturauppgifterna fylls i.
  if (typ === "reservation" && process.env.RESEND_API_KEY) {
    const from = process.env.FORM_FROM_EMAIL || `UGL Sverige <noreply@${new URL(SITE.url).hostname.replace(/^www\./, "")}>`;
    const bas = new URL(req.url).origin;
    const lank = `${bas}/komplettera?kurs=${encodeURIComponent(String(data.kurs || ""))}&epost=${encodeURIComponent(epost)}`;
    const fornamn = escapeHtml(String(data.namn || "").split(" ")[0]);
    const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#17191B;max-width:560px">
<p>Hej ${fornamn}!</p>
<p>Din plats på UGL vecka ${escapeHtml(String(data.vecka || ""))}, ${escapeHtml(String(data.period || ""))} på ${escapeHtml(String(data.kursgard || ""))} är reserverad.</p>
<p>Fyll i fakturauppgifter och det praktiska så är platsen bokad. Det tar ett par minuter.</p>
<p><a href="${lank}" style="display:inline-block;background:#17191B;color:#fff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:bold">Bekräfta min plats</a></p>
<p>Frågor? Svara på det här mejlet eller ring ${SITE.phone}.</p>
<p>Vänliga hälsningar<br>UGL Sverige</p></div>`;
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: epost, reply_to: process.env.FORM_TO_EMAIL || SITE.email, subject: "Din plats på UGL är reserverad", html }),
      }).catch((e) => console.error("resend kund", e))
    );
  }

  await Promise.all(jobs);
  return NextResponse.json({ ok: true });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}
