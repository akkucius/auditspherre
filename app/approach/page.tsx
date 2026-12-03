import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { STEPS, pad2 } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Our Audit Approach — 6-Step Methodology",
  path: "/approach",
  description:
    "A structured six-step audit methodology: understanding the environment, risk assessment, planning, execution, reporting and remediation review.",
  keywords: ["audit methodology", "system audit process", "IT risk assessment process", "audit planning", "remediation review"],
});

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Auditspherre audit methodology",
  url: `${SITE_URL}/approach`,
  step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.desc })),
};

export default function ApproachPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Approach", "/approach")} />
      <JsonLd data={howToSchema} />
      <section className="section">
        <div className="blob" style={{ top: -220, right: -220, width: 760, height: 760 }} />
        <div className="container page-hero stack">
          <div className="eyebrow">Our approach</div>
          <h1 className="h1">A structured, systematic audit methodology.</h1>
          <p className="lead">
            Six stages that ensure comprehensive coverage and consistent quality of deliverables — from first
            conversation to closure of observations.
          </p>
        </div>
      </section>

      <section>
        <ol className="container" style={{ listStyle: "none", margin: "0 auto", paddingBottom: "clamp(64px, 9vw, 112px)" }}>
          {STEPS.map((s, i) => (
            <li key={s.title} className="step-row">
              <div className="head">
                <span className="big" aria-hidden="true">{pad2(i + 1)}</span>
                <h2>{s.title}</h2>
              </div>
              <p className="body">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        heading="Ready to start with step one?"
        body="Tell us about your environment and we’ll propose a scope and timeline."
      />
    </>
  );
}
