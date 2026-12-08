import "server-only";
import nodemailer from "nodemailer";
import type { Lead } from "./leads-store";
import { site } from "./site";
import { waNumber } from "./phone";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Emails the clinic about a new lead. Silently skipped if SMTP isn't configured. */
export async function notifyClinic(lead: Lead) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return { skipped: true };

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: Number(SMTP_PORT || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ["Type", lead.type === "appointment" ? "Appointment request" : "Contact message"],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "—"],
    ["Treatment", lead.service || "—"],
    ["Preferred", [lead.preferredDate, lead.preferredTime].filter(Boolean).join(", ") || "—"],
    ["Message", lead.message || "—"],
    ["Submitted from", lead.sourcePage],
    ["Source", [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ") || lead.referrer || "Direct"],
  ];

  await transporter.sendMail({
    from: `"${site.shortName} Website" <${SMTP_USER}>`,
    to: LEAD_NOTIFY_EMAIL || site.email,
    replyTo: lead.email || undefined,
    subject: `New ${lead.type === "appointment" ? "appointment request" : "message"}: ${lead.name}${lead.service ? ` – ${lead.service}` : ""}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="color:#226a66">New website lead</h2>
      <table style="border-collapse:collapse;width:100%">${rows
        .map(([k, v]) => `<tr><td style="padding:8px;border-bottom:1px solid #d8f4f1;color:#6f8786;width:140px">${k}</td><td style="padding:8px;border-bottom:1px solid #d8f4f1">${esc(v)}</td></tr>`)
        .join("")}</table>
      <p style="margin-top:16px"><a href="https://wa.me/${waNumber(lead.phone)}" style="color:#226a66">Reply on WhatsApp</a></p>
    </div>`,
  });
  return { sent: true };
}
