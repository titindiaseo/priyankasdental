import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { getLeads } from "@/lib/leads-store";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin | Dentaleze", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Defence in depth — middleware already guards these routes
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
  const newCount = (await getLeads().catch(() => [])).filter((l) => l.status === "New").length;
  return (
    <div className="min-h-screen bg-mist-50 lg:flex">
      <AdminNav newCount={newCount} />
      <div className="min-w-0 flex-1 px-5 py-8 md:px-10">{children}</div>
    </div>
  );
}
