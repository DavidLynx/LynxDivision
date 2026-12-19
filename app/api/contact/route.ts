import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const payload = request.headers.get("content-type")?.includes("application/json")
    ? await request.json().catch(() => null)
    : await request.formData().then(data => Object.fromEntries(data)).catch(() => null);
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }
  const text = (key: string, max = 3000) => typeof payload[key] === "string" ? payload[key].trim().slice(0, max) : "";
  const name = text("name", 160);
  const email = text("email", 254);
  const country = text("country", 120);
  const projectType = text("projectType", 120);
  const budget = text("budget", 120);
  const timeline = text("timeline", 160);
  const preferredLanguage = text("preferredLanguage", 80);
  const description = text("description");
  const company = text("company", 160);
  const honeypot = text("website", 160);
  const consent = payload.consent === "on" || payload.consent === true;

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !emailPattern.test(email) || !country || !projectType || !budget || !timeline || !preferredLanguage || !description || !consent) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: "Contact service is not configured" }, { status: 503 });
  }

  const lines = [
    `Name: ${name}`,
    `Company: ${company || "Not provided"}`,
    `Country: ${country}`,
    `Email: ${email}`,
    `Project: ${projectType}`,
    `Budget: ${budget}`,
    `Timeline: ${timeline}`,
    `Language: ${preferredLanguage}`,
    "",
    description,
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Lynx project inquiry: ${projectType}`,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Email provider rejected the request" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
