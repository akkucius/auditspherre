import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { EXCHANGES, SERVICES, STEPS, WHY_CHOOSE, pad2 } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Auditspherre — System Audit, Cyber Security Assurance & Regulatory Compliance",
  absoluteTitle: true,
  path: "/",
  description:
    "Auditspherre is a system audit firm empanelled with NSE, BSE, NCDEX, MSE and MCX, specialising in IT risk assessments, cyber security assurance and SEBI regulatory compliance for Indian market participants.",
  keywords: [
    "system audit", "SEBI system audit", "stock broker system audit", "cyber security audit", "IT audit Mumbai",
    "NSE empanelled auditor", "BSE system audit", "MCX system audit", "NCDEX audit", "CISA auditor",
    "regulatory compliance audit India",
  ],
});

export default function HomePage() {
  return (
    <>
      <section className="section">
        <div className="blob" style={{ top: -180, right: -200, width: 820, height: 820 }} />
        <div className="blob blob--soft" style={{ bottom: -260, left: "35%", width: 560, height: 560 }} />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">Cybersecurity · Compliance · Assurance</div>
            <h1 className="h1 h1--hero">Trust through compliance.</h1>
            <p className="lead">
              System Audits, IT Risk Assessments and regulatory compliance services for entities operating in India’s
              securities and commodities markets.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary">Request an audit <span aria-hidden="true">→</span></Link>
              <Link href="/services" className="btn btn-secondary">Explore services</Link>
            </div>
          </div>
          <div className="hero-cards">
            <div className="glass wide">
              <div className="label">Exchange empanelment</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
                <span className="stat-xl">5/5</span>
                <span className="stat-note" style={{ fontSize: 16, maxWidth: 220 }}>major Indian stock &amp; commodity exchanges</span>
              </div>
              <ul className="chips">
                {EXCHANGES.map((e) => <li key={e.code} className="chip">{e.code}</li>)}
              </ul>
            </div>
            <div className="glass small">
              <span className="stat-lg">2</span>
              <span className="stat-note">CISA-qualified partners leading every engagement</span>
            </div>
            <div className="glass small">
              <span className="stat-lg">6</span>
              <span className="stat-note">step structured audit methodology</span>
            </div>
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="container strip-inner">
          <span className="label">Empanelled with</span>
          <ul className="strip-list">
            {EXCHANGES.map((e) => <li key={e.code} title={e.name}>{e.code}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="blob blob--faint" style={{ top: "30%", left: "-15%", width: "60%", height: "90%" }} />
        <div className="container pad stack gap-56">
          <div className="section-head">
            <div className="stack">
              <div className="eyebrow">Core services</div>
              <h2 className="h2">Strengthening technology. Securing operations. Ensuring compliance.</h2>
            </div>
            <p className="body">
              Technology assurance, information security and regulatory audits — aligned with SEBI guidelines and exchange requirements.
            </p>
          </div>
          <div className="grid-auto">
            {SERVICES.map((s) => (
              <Link key={s.id} href={`/services#${s.id}`} className="glass service-card">
                <span className="letter">{s.letter}</span>
                <h3>{s.title}</h3>
                <ul>{s.teaser.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="more">View service →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container pad stack gap-56">
          <div className="section-head-row">
            <div className="stack" style={{ maxWidth: 640 }}>
              <div className="eyebrow">Our approach</div>
              <h2 className="h2">A structured methodology, start to closure.</h2>
            </div>
            <Link href="/approach" className="link-underline">See how we work →</Link>
          </div>
          <ol className="step-grid" style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {STEPS.map((s, i) => (
              <li key={s.title} style={{ display: "flex", flexDirection: "column", gap: 14, padding: "24px 20px 0 0" }}>
                <span className="letter">{pad2(i + 1)}</span>
                <span className="t">{s.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="container pad split">
          <div className="stack sticky">
            <div className="eyebrow">Why Auditspherre</div>
            <h2 className="h2">Specialists in financial market audits.</h2>
            <p className="body" style={{ maxWidth: 440 }}>
              Effective auditing goes beyond identifying gaps — it helps organisations build secure, resilient and compliant technology environments.
            </p>
          </div>
          <ol className="rows" style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {WHY_CHOOSE.map((w, i) => (
              <li key={w} className="num-row">
                <span className="n">{pad2(i + 1)}</span>
                <span className="t">{w}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
