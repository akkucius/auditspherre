import Link from "next/link";
import Logo from "./Logo";
import { CONTACT } from "@/lib/content";

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/leadership", label: "Leadership" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="stack gap-18">
            <Logo dark size={26} />
            <p className="f-text" style={{ color: "var(--muted)", maxWidth: 280 }}>
              Your trusted partner in System Audit &amp; Cyber Security Assurance.
            </p>
          </div>
          <div className="stack gap-12">
            <div className="label">Company</div>
            {PAGES.map((p) => (
              <Link key={p.href} href={p.href} className="f-link">{p.label}</Link>
            ))}
          </div>
          <div className="stack gap-12">
            <div className="label">Contact</div>
            <span className="f-text">{CONTACT.persons}</span>
            <a href={`mailto:${CONTACT.email}`} className="f-link" style={{ wordBreak: "break-all" }}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="f-link">{CONTACT.phone}</a>
          </div>
          <div className="stack gap-12">
            <div className="label">Office</div>
            <address className="f-text" style={{ fontStyle: "normal" }}>{CONTACT.address}</address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Auditspherre. All rights reserved.</span>
          <span className="mono" style={{ letterSpacing: "0.08em" }}>EMPANELLED · NSE · BSE · NCDEX · MSE · MCX</span>
        </div>
      </div>
    </footer>
  );
}
