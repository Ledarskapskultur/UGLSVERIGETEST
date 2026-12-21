"use client";
import { track } from "@vercel/analytics";

type Data = Record<string, string | number | boolean | null>;

/** Mäter steg i flödet: guide, förslag, val av vecka, reservation. Inga personuppgifter skickas. */
export function sparHandelse(namn: string, data: Data = {}) {
  try { track(namn, data); } catch {}
  try {
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({ event: namn, ...data });
  } catch {}
}
