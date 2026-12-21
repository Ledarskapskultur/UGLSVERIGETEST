import Link from "next/link";

/** Korta trygghetsrader precis vid knappen. */
export function Trygghet() {
  return (
    <ul className="trygg trygg--lodrat trygg--liten">
      <li>Kostnadsfri reservation, inget betalas nu</li>
      <li>Handledare certifierade av Försvarshögskolan</li>
      <li><Link href="/villkor" className="textlank">Avbokningsvillkor</Link></li>
    </ul>
  );
}
