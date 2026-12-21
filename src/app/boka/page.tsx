import type { Metadata } from "next";
import Link from "next/link";
import { BokaFlode } from "@/components/BokaFlode";
import { KURSER } from "@/data/kurser";

export const metadata: Metadata = { title: "Reservera plats", robots: { index: false, follow: true }, alternates: { canonical: "/boka" } };

export default async function Boka({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const id = typeof sp.kurs === "string" ? sp.kurs : "";
  const k = KURSER.find((x) => x.id === id);
  return (
    <section className="sek sek--papper">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div><span className="eyebrow">Reservation</span><h1 className="rubrik">Reservera din plats</h1></div>
        {k && k.status === "L" ? <BokaFlode k={k} /> : (
          <div className="vitkort">
            <p>{k ? "Den här veckan är fullbokad." : "Vi hittar inte veckan du valde."} Välj en annan vecka så hjälper vi dig vidare.</p>
            <Link href="/kurser" className="knapp knapp--mork" style={{ alignSelf: "flex-start" }}>Till kursveckorna</Link>
          </div>
        )}
      </div>
    </section>
  );
}
