import { Users, MousePointerClick, Eye, Timer, Search, Target, ListOrdered, Activity } from "lucide-react";
import { ga4Configured, gscConfigured, getGa4Overview, getSearchConsole } from "@/lib/analytics";
import { AdminHeader, Panel, StatCard } from "@/components/admin/bits";
import { TrendChart, HBarChart } from "@/components/admin/Charts";

function Setup({ title, steps }: { title: string; steps: string[] }) {
  return (
    <Panel title={title} subtitle="Not connected yet">
      <ol className="list-decimal space-y-2 pl-5 text-sm text-ink-soft">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
    </Panel>
  );
}

export default async function AnalyticsPage() {
  const [ga, gsc] = await Promise.all([
    ga4Configured() ? getGa4Overview().catch((e) => ({ error: String(e.message || e) })) : null,
    gscConfigured() ? getSearchConsole().catch((e) => ({ error: String(e.message || e) })) : null,
  ]);
  const mins = (s: number) => `${Math.floor(s / 60)}m ${s % 60}s`;

  return (
    <>
      <AdminHeader title="Website Performance" subtitle="Traffic from Google Analytics 4 and search visibility from Google Search Console — last 28 days." />

      <h2 className="mb-4 font-serif text-2xl font-semibold text-ink">Traffic (Google Analytics 4)</h2>
      {!ga ? (
        <Setup title="Connect Google Analytics 4" steps={[
          "Create a GA4 property and copy the Measurement ID (G-XXXX) into NEXT_PUBLIC_GA_ID.",
          "Copy the numeric Property ID into GA4_PROPERTY_ID.",
          "In GA4 → Admin → Property access management, add the service-account email as a Viewer.",
          "Redeploy — this page will fill in automatically.",
        ]} />
      ) : "error" in ga ? (
        <p className="rounded-2xl bg-rose-50 px-5 py-4 text-sm text-rose-700">GA4 error: {ga.error}</p>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Visitors" value={ga.users.toLocaleString("en-IN")} icon={Users} accent />
            <StatCard label="Sessions" value={ga.sessions.toLocaleString("en-IN")} icon={Activity} />
            <StatCard label="Page views" value={ga.pageViews.toLocaleString("en-IN")} icon={Eye} />
            <StatCard label="Avg. session" value={mins(ga.avgSessionSec)} hint={`Engagement rate ${ga.engagementRate}%`} icon={Timer} />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <Panel title="Visitors per day" className="xl:col-span-2"><TrendChart data={ga.daily} primaryKey="users" primaryName="Visitors" /></Panel>
            <Panel title="Traffic sources"><HBarChart data={ga.sources} name="Sessions" /></Panel>
          </div>
          <Panel title="Top pages" className="mt-6"><HBarChart data={ga.topPages} name="Views" /></Panel>
        </>
      )}

      <h2 className="mb-4 mt-10 font-serif text-2xl font-semibold text-ink">Google Search (Search Console)</h2>
      {!gsc ? (
        <Setup title="Connect Google Search Console" steps={[
          "Verify your domain in Google Search Console.",
          "Set GSC_SITE_URL (e.g. sc-domain:dentaleze.com or https://www.dentaleze.com/).",
          "In Search Console → Settings → Users and permissions, add the service-account email (Restricted is enough).",
          "Submit /sitemap.xml in Search Console, then redeploy.",
        ]} />
      ) : "error" in gsc ? (
        <p className="rounded-2xl bg-rose-50 px-5 py-4 text-sm text-rose-700">Search Console error: {gsc.error}</p>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Clicks from Google" value={gsc.clicks.toLocaleString("en-IN")} icon={MousePointerClick} accent />
            <StatCard label="Impressions" value={gsc.impressions.toLocaleString("en-IN")} icon={Search} />
            <StatCard label="Click-through rate" value={`${gsc.ctr}%`} icon={Target} />
            <StatCard label="Avg. position" value={gsc.position} icon={ListOrdered} />
          </div>
          <Panel title="Top search queries" className="mt-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-ink-muted">
                  <tr><th className="py-2">Query</th><th className="py-2 text-right">Clicks</th><th className="py-2 text-right">Impressions</th><th className="py-2 text-right">CTR</th><th className="py-2 text-right">Position</th></tr>
                </thead>
                <tbody>
                  {gsc.queries.map((q) => (
                    <tr key={q.query} className="border-t border-aqua-50">
                      <td className="py-2.5 text-ink">{q.query}</td><td className="py-2.5 text-right">{q.clicks}</td><td className="py-2.5 text-right">{q.impressions}</td><td className="py-2.5 text-right">{q.ctr}%</td><td className="py-2.5 text-right">{q.position}</td>
                    </tr>
                  ))}
                  {!gsc.queries.length && <tr><td colSpan={5} className="py-8 text-center text-ink-muted">No search data yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </Panel>
        </>
      )}
    </>
  );
}
