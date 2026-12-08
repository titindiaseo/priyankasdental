import type { Lead, LeadStatus } from "./leads-store";
import { LEAD_STATUSES } from "./leads-store";

const TZ = process.env.CLINIC_TIMEZONE || "Asia/Kolkata";
/** Calendar day (YYYY-MM-DD) in the clinic's timezone */
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ });

const pageName = (p: string) => {
  if (!p) return "—";
  if (p === "/") return "Home";
  const last = p.split("/").filter(Boolean).pop() || p;
  return last.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

export function sourceOf(l: Lead) {
  if (l.utmSource) return l.utmSource.toLowerCase();
  if (l.referrer) {
    try {
      const h = new URL(l.referrer).hostname.replace(/^www\./, "");
      if (h.includes("google")) return "google (organic)";
      if (h.includes("instagram")) return "instagram";
      if (h.includes("facebook")) return "facebook";
      if (h.includes("bing")) return "bing";
      if (h.includes("chatgpt") || h.includes("openai") || h.includes("perplexity") || h.includes("gemini") || h.includes("claude")) return "ai assistant";
      return h;
    } catch {
      return "referral";
    }
  }
  return "direct";
}

export function computeStats(leads: Lead[], days = 30) {
  const now = new Date();
  const todayKey = dayKey(now);
  const weekAgo = new Date(now.getTime() - 7 * 864e5);
  const monthAgo = new Date(now.getTime() - 30 * 864e5);

  const created = (l: Lead) => new Date(l.createdAt);
  const byStatus = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0])) as Record<LeadStatus, number>;
  leads.forEach((l) => (byStatus[(l.status as LeadStatus) in byStatus ? (l.status as LeadStatus) : "New"] += 1));

  const converted = byStatus.Booked + byStatus.Completed;
  const closed = converted + byStatus.Lost;

  // daily series
  const series: { date: string; label: string; leads: number; booked: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 864e5);
    series.push({ date: dayKey(d), label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: TZ }), leads: 0, booked: 0 });
  }
  const idx = new Map(series.map((s, i) => [s.date, i]));
  leads.forEach((l) => {
    const i = idx.get(dayKey(created(l)));
    if (i === undefined) return;
    series[i].leads += 1;
    if (l.status === "Booked" || l.status === "Completed") series[i].booked += 1;
  });

  const count = (fn: (l: Lead) => string) => {
    const m = new Map<string, number>();
    leads.forEach((l) => m.set(fn(l) || "—", (m.get(fn(l) || "—") || 0) + 1));
    return [...m.entries()].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  };

  return {
    total: leads.length,
    today: leads.filter((l) => dayKey(created(l)) === todayKey).length,
    week: leads.filter((l) => created(l) >= weekAgo).length,
    month: leads.filter((l) => created(l) >= monthAgo).length,
    newCount: byStatus.New,
    appointments: leads.filter((l) => l.type === "appointment").length,
    conversionRate: leads.length ? Math.round((converted / leads.length) * 100) : 0,
    winRate: closed ? Math.round((converted / closed) * 100) : 0,
    byStatus,
    series,
    byService: count((l) => l.service).slice(0, 8),
    bySource: count(sourceOf).slice(0, 8),
    byPage: count((l) => pageName(l.sourcePage)).slice(0, 8),
  };
}
