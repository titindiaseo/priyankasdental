import { CalendarDays, Phone } from "lucide-react";
import { getLeads } from "@/lib/leads-store";
import { AdminHeader, StatusBadge } from "@/components/admin/bits";

export default async function AppointmentsPage() {
  const leads = (await getLeads().catch(() => [])).filter((l) => l.type === "appointment" && l.preferredDate && l.status !== "Lost");
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const upcoming = leads.filter((l) => l.preferredDate >= today).sort((a, b) => a.preferredDate.localeCompare(b.preferredDate));
  const past = leads.filter((l) => l.preferredDate < today).sort((a, b) => b.preferredDate.localeCompare(a.preferredDate)).slice(0, 20);

  const group = (list: typeof leads) =>
    list.reduce<Record<string, typeof leads>>((acc, l) => ((acc[l.preferredDate] ||= []).push(l), acc), {});

  const Day = ({ date, items }: { date: string; items: typeof leads }) => (
    <div className="rounded-3xl border border-aqua-100 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-aqua-600 to-aqua-800 text-center text-white">
          <div>
            <p className="font-serif text-2xl font-semibold leading-none">{new Date(date).getDate()}</p>
            <p className="text-[10px] uppercase tracking-wider">{new Date(date).toLocaleDateString("en-IN", { month: "short" })}</p>
          </div>
        </div>
        <div>
          <p className="font-semibold text-ink">{new Date(date).toLocaleDateString("en-IN", { weekday: "long" })}{date === today && <span className="ml-2 rounded-full bg-gold-200 px-2 py-0.5 text-xs text-gold-700">Today</span>}</p>
          <p className="text-sm text-ink-muted">{items.length} request{items.length > 1 ? "s" : ""}</p>
        </div>
      </div>
      <ul className="space-y-3">
        {items.map((l) => (
          <li key={l.id} className="flex items-center justify-between gap-3 rounded-2xl bg-mist-50 p-3">
            <div className="min-w-0">
              <p className="truncate font-medium text-ink">{l.name}</p>
              <p className="truncate text-xs text-ink-muted">{l.preferredTime} · {l.service}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <StatusBadge status={l.status} />
              <a href={`tel:${l.phone}`} aria-label={`Call ${l.name}`} className="grid h-8 w-8 place-items-center rounded-lg bg-white text-aqua-700"><Phone className="h-4 w-4" /></a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <AdminHeader title="Appointments" subtitle="Requested visits grouped by the patient's preferred date. Confirm by phone or WhatsApp, then mark as Booked." />
      <h2 className="mb-4 flex items-center gap-2 font-serif text-2xl font-semibold text-ink"><CalendarDays className="h-5 w-5 text-gold-500" /> Upcoming</h2>
      {upcoming.length ? (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {Object.entries(group(upcoming)).map(([d, items]) => <Day key={d} date={d} items={items} />)}
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed border-aqua-200 bg-white p-10 text-center text-ink-muted">No upcoming appointment requests.</p>
      )}
      {past.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 font-serif text-2xl font-semibold text-ink">Recent past requests</h2>
          <div className="grid gap-5 opacity-80 md:grid-cols-2 2xl:grid-cols-3">
            {Object.entries(group(past)).map(([d, items]) => <Day key={d} date={d} items={items} />)}
          </div>
        </>
      )}
    </>
  );
}
