import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="blob" style={{ top: -220, right: -220, width: 760, height: 760 }} />
      <div className="container page-hero stack" style={{ paddingBottom: "clamp(80px, 11vw, 144px)" }}>
        <div className="eyebrow">404</div>
        <h1 className="h1">This page isn’t in scope.</h1>
        <p className="lead">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/contact" className="btn btn-secondary">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
