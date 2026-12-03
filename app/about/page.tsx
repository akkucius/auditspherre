import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { EXCHANGES, MISSION, pad2 } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About — Exchange-Empanelled System Audit Firm, Mumbai",
  path: "/about",
  description:
    "Auditspherre is a professional audit firm in Mumbai, empanelled with NSE, BSE, NCDEX, MSE and MCX, helping financial market entities maintain secure and compliant technology.",
  keywords: ["about Auditspherre", "empanelled system auditor", "NSE BSE NCDEX MSE MCX empanelment", "IT audit firm Mumbai"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("About", "/about")} />
      <section className="section">
        <div className="blob" style={{ top: -220, right: -220, width: 760, height: 760 }} />
        <div className="container page-hero stack">
          <div className="eyebrow">About Auditspherre</div>
          <h1 className="h1">An audit firm built for India’s financial markets.</h1>
          <div className="two-col" style={{ paddingTop: 12 }}>
            <p className="lead">
              Auditspherre is a professional audit firm specialising in System Audits, IT Risk Assessments and regulatory
              compliance services for entities operating in the Indian securities and commodities markets.
            </p>
            <p className="lead">
              With a strong focus on technology assurance, information security and regulatory requirements, we help
              organisations maintain robust IT systems, identify vulnerabilities, mitigate technology risks and comply
              with regulatory guidelines and exchange requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="blob blob--faint" style={{ top: "10%", left: "-20%", width: "70%", height: "100%" }} />
        <div className="container split" style={{ alignItems: "center", paddingBlock: "clamp(56px, 8vw, 104px)" }}>
          <div className="stack">
            <div className="eyebrow">Exchange empanelments</div>
            <h2 className="h2">Empanelled with all five major exchanges.</h2>
            <p className="body" style={{ maxWidth: 460 }}>
              These empanelments enable us to undertake audit assignments in accordance with each exchange’s requirements
              and the applicable regulatory frameworks.
            </p>
          </div>
          <div className="glass emp-table" role="table" aria-label="Exchange empanelments">
            {EXCHANGES.map((e) => (
              <div key={e.code} className="emp-row" role="row">
                <span className="code" role="cell">{e.code}</span>
                <span className="name" role="cell">{e.name}</span>
                <span className="badge" role="cell">Empanelled</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container pad split">
          <div className="stack gap-28">
            <div className="eyebrow">Our vision</div>
            <p className="statement">
              To be a trusted audit and assurance partner for organisations in the financial markets by promoting secure
              technology environments, strong internal controls and regulatory compliance.
            </p>
          </div>
          <div className="stack gap-28">
            <div className="eyebrow">Our mission</div>
            <ol className="rows" style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {MISSION.map((m, i) => (
                <li key={m} className="num-row num-row--sm">
                  <span className="n">{pad2(i + 1)}</span>
                  <span className="t">{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div className="container stack gap-28" style={{ maxWidth: 1000, paddingTop: "clamp(80px, 11vw, 144px)" }}>
          <div className="eyebrow">Our commitment</div>
          <h2 className="h2" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>Effective auditing goes beyond identifying gaps.</h2>
          <p className="lead" style={{ maxWidth: 720 }}>
            It is about helping organisations build secure, resilient and compliant technology environments. We strive
            to be a reliable audit partner — supporting clients in strengthening their systems, improving internal
            controls and meeting evolving regulatory expectations.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
