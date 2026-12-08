import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { LeadStatus } from "@/lib/leads-store";

export function StatCard({ label, value, hint, icon: Icon, accent }: { label: string; value: string | number; hint?: string; icon: LucideIcon; accent?: boolean }) {
  return (
    <div className={clsx("rounded-3xl border p-5 shadow-soft", accent ? "border-transparent bg-gradient-to-br from-aqua-600 to-aqua-800 text-white" : "border-aqua-100 bg-white")}>
      <div className="flex items-center justify-between">
        <p className={clsx("text-sm font-medium", accent ? "text-aqua-100" : "text-ink-muted")}>{label}</p>
        <span className={clsx("grid h-9 w-9 place-items-center rounded-xl", accent ? "bg-white/15 text-gold-200" : "bg-aqua-50 text-aqua-600")}>
          <Icon className="h-[18px] w-[18px]" aria-hidden />
        </span>
      </div>
      <p className={clsx("mt-3 font-serif text-4xl font-semibold", accent ? "text-white" : "text-ink")}>{value}</p>
      {hint && <p className={clsx("mt-1 text-xs", accent ? "text-aqua-100/80" : "text-ink-muted")}>{hint}</p>}
    </div>
  );
}

export function Panel({ title, subtitle, children, action, className }: { title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <section className={clsx("rounded-3xl border border-aqua-100 bg-white p-6 shadow-soft", className)}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
          {subtitle && <p className="text-sm text-ink-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export const statusStyles: Record<LeadStatus, string> = {
  New: "bg-sky-50 text-sky-800 ring-sky-200",
  Contacted: "bg-amber-50 text-amber-800 ring-amber-200",
  Booked: "bg-aqua-50 text-aqua-800 ring-aqua-200",
  Completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Lost: "bg-slate-100 text-slate-600 ring-slate-200",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return <span className={clsx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1", statusStyles[status] || statusStyles.New)}>{status}</span>;
}

export function AdminHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-4xl font-semibold text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-ink-muted">{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}

export function StorageNotice({ mode }: { mode: string }) {
  if (mode === "google-sheets") return null;
  return (
    <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
      {mode === "local-file"
        ? "Demo mode: leads are being saved to a local file (.data/leads.json). Add the Google Sheets environment variables to store leads in your spreadsheet."
        : "Lead storage is not configured. Add GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY — see README."}
    </div>
  );
}
