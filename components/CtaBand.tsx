import Link from "next/link";

export default function CtaBand({
  heading = "Due for your next system audit?",
  body = "Talk to our CISA-qualified partners about scope, timelines and exchange requirements.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="section" style={{ paddingBlock: "clamp(64px, 9vw, 120px)" }}>
      <div className="blob" style={{ top: "-40%", left: "-10%", width: "70%", height: "180%" }} />
      <div className="blob blob--soft" style={{ bottom: "-60%", right: "-5%", width: "50%", height: "160%" }} />
      <div className="container">
        <div className="glass cta-card">
          <div className="stack">
            <h2>{heading}</h2>
            <p className="body">{body}</p>
          </div>
          <Link href="/contact" className="btn btn-primary" style={{ padding: "18px 28px" }}>
            Request an audit <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
