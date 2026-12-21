import { NextResponse } from "next/server";
import { regionFranLan } from "@/lib/region";

/**
 * Ungefärligt läge från besökarens IP-adress, via Vercels huvuden.
 * Används bara som förslag i guiden. Inget sparas.
 */
export async function GET(req: Request) {
  const h = req.headers;
  const land = h.get("x-vercel-ip-country");
  const lan = h.get("x-vercel-ip-country-region");
  const stadRaw = h.get("x-vercel-ip-city");
  let stad: string | null = null;
  try { stad = stadRaw ? decodeURIComponent(stadRaw) : null; } catch { stad = stadRaw; }
  const region = land === "SE" ? regionFranLan(lan) : null;
  return NextResponse.json({ region, stad: region ? stad : null }, { headers: { "Cache-Control": "private, no-store" } });
}
