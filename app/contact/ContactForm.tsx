"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "fallback";

const SERVICES = [
  "System Audit (half-yearly / annual)",
  "IT Infrastructure & Data Centre Audit",
  "Regulatory Compliance & Risk Assessment",
  "Not sure yet",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");

    const body = `Name: ${data.name}\nOrganisation: ${data.org}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\n\n${data.message}`;
    const link = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Audit enquiry — ${data.org || data.name}`)}&body=${encodeURIComponent(body)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setMailto(link);
      setStatus("fallback");
      window.location.href = link;
    }
  }

  if (status === "sent" || status === "fallback") {
    return (
      <div className="form-done" role="status">
        <h2>{status === "sent" ? "Thank you — we’ve received your enquiry." : "Your email is ready to send."}</h2>
        <p className="form-note">
          {status === "sent"
            ? "One of our partners will get back to you shortly."
            : <>We’ve opened your email app with the enquiry filled in. If nothing opened, <a href={mailto}>click here</a> or write to {CONTACT.email}.</>}
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus("idle")}>New enquiry</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Send an enquiry</h2>
      <div className="field-pair">
        <label className="field">Name<input name="name" required autoComplete="name" /></label>
        <label className="field">Organisation<input name="org" autoComplete="organization" /></label>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" /></label>
        <label className="field">Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label className="field">
        Service of interest
        <select name="service" defaultValue={SERVICES[0]}>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="field">Message<textarea name="message" rows={4} /></label>
      <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : <>Send enquiry <span aria-hidden="true">→</span></>}
      </button>
    </form>
  );
}
