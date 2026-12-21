import Link from "next/link";

export function Logo({ ljus = false }: { ljus?: boolean }) {
  return (
    <Link href="/" className={`logo2${ljus ? " logo2--ljus" : ""}`} aria-label="UGL Sverige, till startsidan">
      <span className="logo2__ugl">UGL</span>
      <span className="logo2__rad"><span className="logo2__linje" /><span className="logo2__sverige">SVERIGE</span><span className="logo2__linje" /></span>
    </Link>
  );
}
