import Link from "next/link";
import { Users, CalendarCheck, Sparkles, TrendingUp, Inbox, Percent } from "lucide-react";
import { getLeads, storageMode } from "@/lib/leads-store";
import { computeStats } from "@/lib/lead-stats";
import { AdminHeader, Panel, StatCard, StatusBadge, StorageNotice } from "@/components/admin/bits";
import { TrendChart, HBarChart } from "@/components/admin/Charts";

export default async function Dashboard() {
  let error = "";
  const leads = await getLeads().catch((e) => { error = String(e?.message || e); return []; });
  const s = computeStats(leads, 30);
  const recent = leads.slice(0, 6);
  const statusTotal = Math.max(1, s.total);

  return (
    <>
      <AdminHeader title="Dashboard" subtitle={`Welcome back. Here's how Dentaleze is doing — ${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" })}.`}>
        <Link href="/admin/leads" className="btn-primary">View all leads</Link>
      </AdminHeader>
      <StorageNotice mode={storageMode()} />
      {error && <p className="mb-6 rounded-2xl bg-rose-50 px-5 py-4 text-sm text-rose-700">Couldn&apos;t load leads: {error}</p>}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <StatCard label="New leads (to call)" value={s.newCount} hint="Awaiting first contact" icon={Inbox} accent />
        <StatCard label="Today" value={s.today} hint="Leads received today" icon={Sparkles} />
        <StatCard label="Last 7 days" value={s.week} icon={TrendingUp} />
        <StatCard label="Last 30 days" value={s.month} icon={Users} />
        <StatCard label="Appointment requests" value={s.appointments} hint="All time" icon={CalendarCheck} />
        <StatCard label="Conversion rate" value={`${s.conversionRate}%`} hint="Booked or completed ÷ all leads" icon={Percent} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Leads over time" subtitle="Last 30 days" className="xl:col-span-2">
          <TrendChart data={s.series} primaryKey="leads" primaryName="All leads" secondaryKey="booked" secondaryName="Booked / completed" />
        </Panel>
        <Panel title="Lead pipeline" subtitle="Current status of all leads">
          <div className="space-y-4">
            {Object.entries(s.byStatus).map(([k, v]) => (
              <div key={k}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <StatusBadge status={k as never} />
                  <span className="font-semibold text-ink">{v}</span>
                </div>
                <div className="h-2 rounded-full bg-aqua-50">
                  <div className="h-2 rounded-full bg-[#0f9488]" style={{ width: `${(v / statusTotal) * 100}%` }} />
                </div>
              </div>
            ))}
            <p className="pt-2 text-xs text-ink-muted">Win rate on closed leads: <strong className="text-ink">{s.winRate}%</strong></p>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Top treatments" subtitle="By number of enquiries"><HBarChart data={s.byService} /></Panel>
        <Panel title="Lead sources" subtitle="Where leads came from"><HBarChart data={s.bySource} /></Panel>
        <Panel title="Converting pages" subtitle="Page the form was sent from"><HBarChart data={s.byPage} /></Panel>
      </div>

      <Panel title="Latest leads" className="mt-6" action={<Link href="/admin/leads" className="text-sm font-semibold text-aqua-700">See all →</Link>}>
        {recent.length ? (
          <ul className="divide-y divide-aqua-50">
            {recent.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold text-ink">{l.name} <span className="font-normal text-ink-muted">· {l.phone}</span></p>
                  <p className="text-sm text-ink-muted">{l.service || "General enquiry"} · {new Date(l.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</p>
                </div>
                <StatusBadge status={l.status} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-8 text-center text-ink-muted">No leads yet. They&apos;ll appear here as soon as someone submits a form.</p>
        )}
      </Panel>
    </>
  );
}
