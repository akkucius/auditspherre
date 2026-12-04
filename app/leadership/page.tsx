import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { PARTNERS } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Leadership: CISA-Qualified Partners",
  path: "/leadership",
  description:
    "Auditspherre is led by Archana Akul and Mukesh Akul, both Certified Information Systems Auditors (CISA) focused on system audits, IT governance and assurance.",
  keywords: ["Archana Akul", "Mukesh Akul", "CISA auditor Mumbai", "information systems auditor", "Auditspherre partners"],
});

const peopleSchema = {
  "@context": "https://schema.org",
  "@graph": PARTNERS.map((p) => ({
    "@type": "Person",
    name: p.name,
    jobTitle: "Partner",
    ...(p.photo ? { image: `${SITE_URL}${p.photo}` } : {}),
    hasCredential: { "@type": "EducationalOccupationalCredential", name: "Certified Information Systems Auditor (CISA)" },
    worksFor: { "@id": `${SITE_URL}/#org` },
    knowsAbout: p.focus.slice(1),
  })),
};

export default function LeadershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Leadership", "/leadership")} />
      <JsonLd data={peopleSchema} />
      <section className="section">
        <div className="blob" style={{ top: -200, right: -240, width: 760, height: 760 }} />
        <div className="blob blob--soft" style={{ bottom: -300, left: -200, width: 700, height: 700 }} />
        <div className="container stack gap-56" style={{ paddingTop: "clamp(64px, 10vw, 136px)", paddingBottom: "clamp(80px, 10vw, 128px)" }}>
          <div className="stack gap-28">
            <div className="eyebrow">Leadership &amp; partners</div>
            <h1 className="h1">Led by two CISA-qualified partners.</h1>
            <p className="lead">
              Auditspherre is led by experienced professionals committed to delivering quality audit and assurance services.
            </p>
          </div>
          <div className="partners">
            {PARTNERS.map((p) => (
              <article key={p.name} className="glass partner">
                <div className="partner-head">
                  {p.photo ? (
                    <Image
                      src={p.photo}
                      alt={`${p.name}, Partner and CISA at Auditspherre`}
                      width={240}
                      height={240}
                      sizes="120px"
                      className="avatar avatar--photo"
                    />
                  ) : (
                    <div className={`avatar avatar--${p.tone}`} aria-hidden="true">{p.initials}</div>
                  )}
                  <div className="stack" style={{ gap: 6 }}>
                    <h2>{p.name}</h2>
                    <span className="role">PARTNER · CISA</span>
                  </div>
                </div>
                <ul>{p.focus.map((f) => <li key={f}>{f}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container split" style={{ alignItems: "center", paddingBlock: "clamp(64px, 9vw, 112px)" }}>
          <span className="cisa">CISA</span>
          <p className="lead" style={{ fontSize: "clamp(18px, 1.7vw, 22px)" }}>
            Both partners hold the Certified Information Systems Auditor qualification, reflecting their professional
            credentials in information systems auditing, control and security.
          </p>
        </div>
      </section>

      <CtaBand
        heading="Speak directly with a partner."
        body="Every engagement is led by Archana or Mukesh, from scoping through to remediation review."
      />
    </>
  );
}
