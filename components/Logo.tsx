import Link from "next/link";

export default function Logo({ dark = false, size = 24 }: { dark?: boolean; size?: number }) {
  return (
    <Link href="/" aria-label="Auditspherre home" className={`logo${dark ? " logo--dark" : ""}`} style={{ fontSize: size }}>
      <span className="br">[</span>
      <span className="a">audit</span>
      <span className="br">]</span>
      <span className="s">spherre</span>
    </Link>
  );
}
