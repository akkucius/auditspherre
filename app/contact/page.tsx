import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ContactForm from "./ContactForm";
import { CONTACT } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact — System Audit Firm, Andheri East, Mumbai",
  path: "/contact",
  description:
    "Contact Auditspherre for system audits, cyber security assurance and regulatory compliance. Office in Andheri East, Mumbai.",
  keywords: ["contact Auditspherre", "system auditor Mumbai", "IT audit Andheri East", "request system audit"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Contact", "/contact")} />
      <section className="section">
        <div className="blob" style={{ top: -200, right: -220, width: 780, height: 780 }} />
        <div className="blob blob--faint" style={{ bottom: -260, left: -160, width: 640, height: 640 }} />
        <div className="container stack gap-56" style={{ paddingTop: "clamp(64px, 10vw, 136px)", paddingBottom: "clamp(80px, 10vw, 128px)" }}>
          <div className="stack gap-28">
            <div className="eyebrow">Contact us</div>
            <h1 className="h1">Let’s talk about your next audit.</h1>
          </div>
          <div className="contact-grid">
            <div className="glass contact-card">
              <div className="item">
                <span className="label">Contact person</span>
                <span className="val">{CONTACT.persons}</span>
              </div>
              <div className="item">
                <span className="label">Email</span>
                <a className="val" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
              <div className="item">
                <span className="label">Phone</span>
                <a className="val" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </div>
              <div className="item">
                <span className="label">Office</span>
                <address style={{ fontStyle: "normal", fontSize: 17, lineHeight: 1.55 }}>{CONTACT.address}</address>
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", paddingTop: 6 }}>
                  Open in Maps →
                </a>
              </div>
            </div>
            <div className="glass form-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
