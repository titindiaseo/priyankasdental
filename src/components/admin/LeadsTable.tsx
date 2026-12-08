"use client";

import { useMemo, useState, Fragment } from "react";
import { useRouter } from "next/navigation";
import { Search, Phone, MessageCircle, Mail, ChevronDown, Download, Save, Loader2 } from "lucide-react";
import clsx from "clsx";
import type { Lead, LeadStatus } from "@/lib/leads-store";
import { StatusBadge } from "./bits";
import { waNumber } from "@/lib/phone";

const STATUSES: LeadStatus[] = ["New", "Contacted", "Booked", "Completed", "Lost"];

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

export function LeadsTable({ leads: initial, sourceOf }: { leads: Lead[]; sourceOf: Record<string, string> }) {
  const router = useRouter();
  const [leads, setLeads] = useState(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"All" | LeadStatus>("All");
  const [type, setType] = useState<"all" | "appointment" | "contact">("all");
  const [open, setOpen] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = q.toLowerCase().trim();
    return leads.filter(
      (l) =>
        (status === "All" || l.status === status) &&
        (type === "all" || l.type === type) &&
        (!term || [l.name, l.phone, l.email, l.service, l.message].some((v) => v?.toLowerCase().includes(term)))
    );
  }, [leads, q, status, type]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: leads.length };
    STATUSES.forEach((s) => (c[s] = leads.filter((l) => l.status === s).length));
    return c;
  }, [leads]);

  async function patch(id: string, body: { status?: LeadStatus; notes?: string }) {
    setSaving(id);
    setError("");
    const prev = leads;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...body } : l)));
    try {
      const res = await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Update failed");
      router.refresh();
    } catch (e) {
      setLeads(prev);
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="rounded-3xl border border-aqua-100 bg-white shadow-soft">
      {/* Filters — one row */}
      <div className="flex flex-wrap items-center gap-3 border-b border-aqua-100 p-5">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, phone, treatment…"
            aria-label="Search leads"
            className="w-full rounded-xl border border-aqua-200 py-2.5 pl-10 pr-3 text-sm focus:border-aqua-500 focus:outline-none focus:ring-4 focus:ring-aqua-100"
          />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value as typeof type)} aria-label="Filter by type" className="rounded-xl border border-aqua-200 px-3 py-2.5 text-sm">
          <option value="all">All types</option>
          <option value="appointment">Appointments</option>
          <option value="contact">Contact messages</option>
        </select>
        <a href="/api/admin/export" className="inline-flex items-center gap-2 rounded-xl border border-aqua-200 px-4 py-2.5 text-sm font-medium text-aqua-700 hover:bg-aqua-50">
          <Download className="h-4 w-4" aria-hidden /> Export CSV
        </a>
      </div>
      <div className="flex gap-2 overflow-x-auto border-b border-aqua-100 px-5 py-3">
        {(["All", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={clsx(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition",
              status === s ? "bg-aqua-700 text-white" : "bg-aqua-50 text-ink-soft hover:bg-aqua-100"
            )}
          >
            {s} <span className="opacity-70">({counts[s] ?? 0})</span>
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mx-5 mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-mist-50 text-xs uppercase tracking-wider text-ink-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">Patient</th>
              <th className="px-5 py-3 font-semibold">Treatment</th>
              <th className="px-5 py-3 font-semibold">Preferred slot</th>
              <th className="px-5 py-3 font-semibold">Source</th>
              <th className="px-5 py-3 font-semibold">Received</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <Fragment key={l.id}>
                <tr className={clsx("border-t border-aqua-50 transition hover:bg-aqua-50/40", l.status === "New" && "bg-sky-50/30")}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{l.name}</p>
                    <p className="text-ink-muted">{l.phone}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-ink">{l.service || "—"}</p>
                    <p className="text-xs capitalize text-ink-muted">{l.type}</p>
                  </td>
                  <td className="px-5 py-4 text-ink-soft">{l.preferredDate ? <>{l.preferredDate}<br /><span className="text-xs text-ink-muted">{l.preferredTime}</span></> : "—"}</td>
                  <td className="px-5 py-4 capitalize text-ink-soft">{sourceOf[l.id]}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-ink-soft">{fmt(l.createdAt)}</td>
                  <td className="px-5 py-4">
                    <label className="sr-only" htmlFor={`st-${l.id}`}>Status for {l.name}</label>
                    <select
                      id={`st-${l.id}`}
                      value={l.status}
                      disabled={saving === l.id}
                      onChange={(e) => patch(l.id, { status: e.target.value as LeadStatus })}
                      className="rounded-lg border border-aqua-200 bg-white px-2 py-1.5 text-xs font-medium"
                    >
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <a href={`tel:${l.phone}`} title="Call" aria-label={`Call ${l.name}`} className="grid h-8 w-8 place-items-center rounded-lg bg-aqua-50 text-aqua-700 hover:bg-aqua-100"><Phone className="h-4 w-4" /></a>
                      <a
                        href={`https://wa.me/${waNumber(l.phone)}?text=${encodeURIComponent(`Hello ${l.name}, this is Dentaleze Dental Clinic regarding your ${l.type === "appointment" ? "appointment request" : "message"}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="WhatsApp"
                        aria-label={`WhatsApp ${l.name}`}
                        className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      {l.email && <a href={`mailto:${l.email}`} title="Email" aria-label={`Email ${l.name}`} className="grid h-8 w-8 place-items-center rounded-lg bg-mist-100 text-ink-soft hover:bg-mist-200"><Mail className="h-4 w-4" /></a>}
                      <button
                        onClick={() => setOpen(open === l.id ? null : l.id)}
                        aria-expanded={open === l.id}
                        aria-label="Show details"
                        className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-aqua-50"
                      >
                        <ChevronDown className={clsx("h-4 w-4 transition", open === l.id && "rotate-180")} />
                      </button>
                    </div>
                  </td>
                </tr>
                {open === l.id && (
                  <tr className="bg-ivory-50">
                    <td colSpan={7} className="px-5 pb-6 pt-2">
                      <div className="grid gap-6 md:grid-cols-2">
                        <dl className="grid grid-cols-[120px_1fr] gap-x-4 gap-y-2 text-sm">
                          <dt className="text-ink-muted">Status</dt><dd><StatusBadge status={l.status} /></dd>
                          <dt className="text-ink-muted">Email</dt><dd>{l.email || "—"}</dd>
                          <dt className="text-ink-muted">Message</dt><dd className="whitespace-pre-wrap">{l.message || "—"}</dd>
                          <dt className="text-ink-muted">Form page</dt><dd>{l.sourcePage || "—"}</dd>
                          <dt className="text-ink-muted">Landing page</dt><dd>{l.landingPage || "—"}</dd>
                          <dt className="text-ink-muted">Campaign</dt><dd>{[l.utmSource, l.utmMedium, l.utmCampaign].filter(Boolean).join(" / ") || "—"}</dd>
                          <dt className="text-ink-muted">Referrer</dt><dd className="break-all">{l.referrer || "—"}</dd>
                          <dt className="text-ink-muted">Lead ID</dt><dd className="font-mono text-xs">{l.id}</dd>
                        </dl>
                        <div>
                          <label htmlFor={`notes-${l.id}`} className="mb-1.5 block text-sm font-medium text-ink">Internal notes</label>
                          <textarea
                            id={`notes-${l.id}`}
                            rows={5}
                            defaultValue={l.notes}
                            onChange={(e) => setNotes((n) => ({ ...n, [l.id]: e.target.value }))}
                            placeholder="Call outcome, follow-up date, treatment discussed…"
                            className="w-full rounded-xl border border-aqua-200 bg-white p-3 text-sm focus:border-aqua-500 focus:outline-none focus:ring-4 focus:ring-aqua-100"
                          />
                          <button
                            onClick={() => patch(l.id, { notes: notes[l.id] ?? l.notes })}
                            disabled={saving === l.id}
                            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-aqua-700 px-4 py-2 text-sm font-medium text-white hover:bg-aqua-800 disabled:opacity-60"
                          >
                            {saving === l.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save notes
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center text-ink-muted">No leads match these filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
