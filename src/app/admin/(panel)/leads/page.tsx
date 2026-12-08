import { getLeads, storageMode } from "@/lib/leads-store";
import { sourceOf } from "@/lib/lead-stats";
import { AdminHeader, StorageNotice } from "@/components/admin/bits";
import { LeadsTable } from "@/components/admin/LeadsTable";

export default async function LeadsPage() {
  const leads = await getLeads().catch(() => []);
  const sources = Object.fromEntries(leads.map((l) => [l.id, sourceOf(l)]));
  return (
    <>
      <AdminHeader title="Leads" subtitle="Every appointment request and contact message from the website. Update status as you follow up." />
      <StorageNotice mode={storageMode()} />
      <LeadsTable leads={leads} sourceOf={sources} />
    </>
  );
}
