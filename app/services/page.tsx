import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Services — System Audits, Data Centre Audits & SEBI Compliance",
  path: "/services",
  description:
    "Half-yearly and annual system audits, ITGC reviews, BCP/DR reviews, data centre and network audits, and SEBI and exchange circular compliance assessments.",
  keywords: [
    "half-yearly system audit", "annual system audit", "ITGC review", "BCP DR review", "data centre audit",
    "network security audit", "SEBI compliance assessment", "exchange circular compliance", "technology risk assessment",
  ],
});

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": SERVICES.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.summary,
    url: `${SITE_URL}/services#${s.id}`,
    provider: { "@id": `${SITE_URL}/#org` },
    areaServed: "IN",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i } })),
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Services", "/services")} />
      <JsonLd data={servicesSchema} />
      <section className="section">
        <div className="blob" style={{ top: -220, right: -220, width: 760, height: 760 }} />
        <div className="container page-hero stack">
          <div className="eyebrow">Core services</div>
          <h1 className="h1">Technology assurance, end to end.</h1>
          <p className="lead">
            Three practice areas covering your systems, your infrastructure and your regulatory obligations — aligned
            with SEBI guidelines and exchange requirements.
          </p>
          <nav aria-label="Service areas" style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 8 }}>
            {SERVICES.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="anchor-chip">{s.letter} · {s.short}</a>
            ))}
          </nav>
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className="section rule-top">
          <div
            className="blob blob--faint"
            style={i % 2 === 0
              ? { top: "20%", right: "-15%", width: "60%", height: "100%" }
              : { top: "10%", left: "-15%", width: "60%", height: "100%" }}
          />
          <div className="container pad-md service-split">
            <div className="stack gap-18">
              <span className="letter">{s.letter}</span>
              <h2 className="h2 h2--sm">{s.title}</h2>
              <p className="body" style={{ maxWidth: 420 }}>{s.summary}</p>
            </div>
            <ul className="tiles">
              {s.items.map((item) => <li key={item} className="glass tile">{item}</li>)}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand
        heading="Not sure which audit you need?"
        body="Share your entity type and exchange memberships — we’ll help you scope the right engagement."
      />
    </>
  );
}
