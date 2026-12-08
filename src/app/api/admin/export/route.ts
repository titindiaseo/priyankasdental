import { getLeads, LEAD_COLUMNS } from "@/lib/leads-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Prefix values that spreadsheet apps would treat as formulas (CSV injection guard)
const cell = (v: string) => {
  const safe = /^[=@]/.test(v) || /^[+\-](?![\d\s()-]+$)/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  const leads = await getLeads();
  const csv = [LEAD_COLUMNS.join(","), ...leads.map((l) => LEAD_COLUMNS.map((c) => cell(l[c] || "")).join(","))].join("\r\n");
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="dentaleze-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
