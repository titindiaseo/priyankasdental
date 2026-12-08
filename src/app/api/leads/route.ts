import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { leadSchema } from "@/lib/lead-schema";
import { addLead, type Lead } from "@/lib/leads-store";
import { notifyClinic } from "@/lib/mailer";

export const runtime = "nodejs";

// Best-effort in-memory rate limit: 5 submissions / 10 min per IP
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please call or WhatsApp us instead." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please check the form and try again." }, { status: 400 });
  }
  const d = parsed.data;

  // Bots: honeypot filled, or form submitted impossibly fast — pretend success, store nothing.
  if (d.website || (d.startedAt && Date.now() - d.startedAt < 2500)) return NextResponse.json({ ok: true });

  const now = new Date().toISOString();
  const lead: Lead = {
    id: randomUUID().slice(0, 8),
    createdAt: now,
    type: d.type,
    name: d.name,
    phone: d.phone,
    email: d.email || "",
    service: d.service || (d.type === "contact" ? "General enquiry" : ""),
    preferredDate: d.preferredDate || "",
    preferredTime: d.preferredTime || "",
    message: d.message || "",
    sourcePage: d.sourcePage || "",
    landingPage: d.landingPage || "",
    utmSource: d.utmSource || "",
    utmMedium: d.utmMedium || "",
    utmCampaign: d.utmCampaign || "",
    referrer: d.referrer || "",
    status: "New",
    notes: "",
    updatedAt: now,
  };

  try {
    await addLead(lead);
  } catch (e) {
    console.error("[leads] save failed", e);
    return NextResponse.json({ error: "We couldn't submit your request right now. Please call or WhatsApp us." }, { status: 500 });
  }

  // Awaited so serverless hosts don't cut the email off after responding
  await notifyClinic(lead).catch((e) => console.error("[leads] email failed", e));
  return NextResponse.json({ ok: true, id: lead.id });
}
