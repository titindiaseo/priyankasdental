import "server-only";
import { googleToken } from "./leads-store";

export const ga4Configured = () => Boolean(process.env.GA4_PROPERTY_ID && process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY);
export const gscConfigured = () => Boolean(process.env.GSC_SITE_URL && process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY);

type GaRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] };

async function gaReport(body: object) {
  const token = await googleToken();
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${process.env.GA4_PROPERTY_ID}:runReport`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    next: { revalidate: 900 },
  });
  if (!res.ok) throw new Error(`GA4 error ${res.status}: ${await res.text()}`);
  return (await res.json()) as { rows?: GaRow[]; totals?: GaRow[] };
}

const dateRanges = [{ startDate: "28daysAgo", endDate: "today" }];

export async function getGa4Overview() {
  const [totals, daily, pages, sources] = await Promise.all([
    gaReport({ dateRanges, metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }, { name: "engagementRate" }, { name: "averageSessionDuration" }] }),
    gaReport({ dateRanges, dimensions: [{ name: "date" }], metrics: [{ name: "activeUsers" }, { name: "sessions" }], orderBys: [{ dimension: { dimensionName: "date" } }] }),
    gaReport({ dateRanges, dimensions: [{ name: "pagePath" }], metrics: [{ name: "screenPageViews" }], orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }], limit: 8 }),
    gaReport({ dateRanges, dimensions: [{ name: "sessionSourceMedium" }], metrics: [{ name: "sessions" }], orderBys: [{ metric: { metricName: "sessions" }, desc: true }], limit: 8 }),
  ]);
  const t = totals.rows?.[0]?.metricValues?.map((m) => Number(m.value)) || [0, 0, 0, 0, 0];
  return {
    users: t[0], sessions: t[1], pageViews: t[2], engagementRate: Math.round((t[3] || 0) * 100), avgSessionSec: Math.round(t[4] || 0),
    daily: (daily.rows || []).map((r) => {
      const d = r.dimensionValues![0].value;
      return { label: `${d.slice(6, 8)}/${d.slice(4, 6)}`, users: Number(r.metricValues![0].value), sessions: Number(r.metricValues![1].value) };
    }),
    topPages: (pages.rows || []).map((r) => ({ name: r.dimensionValues![0].value, value: Number(r.metricValues![0].value) })),
    sources: (sources.rows || []).map((r) => ({ name: r.dimensionValues![0].value, value: Number(r.metricValues![0].value) })),
  };
}

export async function getSearchConsole() {
  const token = await googleToken();
  const end = new Date(Date.now() - 2 * 864e5);
  const start = new Date(end.getTime() - 28 * 864e5);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const query = async (dimensions: string[], rowLimit = 10) => {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(process.env.GSC_SITE_URL!)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ startDate: iso(start), endDate: iso(end), dimensions, rowLimit }),
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) throw new Error(`Search Console error ${res.status}: ${await res.text()}`);
    return ((await res.json()).rows || []) as { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number }[];
  };
  const [totals, queries] = await Promise.all([query([], 1), query(["query"], 12)]);
  const t = totals[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  return {
    clicks: t.clicks, impressions: t.impressions, ctr: +(t.ctr * 100).toFixed(1), position: +t.position.toFixed(1),
    queries: queries.map((q) => ({ query: q.keys![0], clicks: q.clicks, impressions: q.impressions, ctr: +(q.ctr * 100).toFixed(1), position: +q.position.toFixed(1) })),
  };
}
