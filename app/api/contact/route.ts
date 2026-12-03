import { NextResponse } from "next/server";

const isEmail = (v: unknown) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields
  if (clean(data.website)) return NextResponse.json({ ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: "Name and a valid email are required" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email delivery not configured" }, { status: 503 });
  }

  const org = clean(data.org, 200);
  const text = [
    `Name: ${name}`,
    `Organisation: ${org}`,
    `Email: ${email}`,
    `Phone: ${clean(data.phone, 40)}`,
    `Service: ${clean(data.service, 120)}`,
    "",
    clean(data.message, 5000),
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Auditspherre Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "archana.akul1327@gmail.com"],
      reply_to: email,
      subject: `Audit enquiry — ${org || name}`,
      text,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
