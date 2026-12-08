"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, CalendarDays, BarChart3, ExternalLink, LogOut } from "lucide-react";
import clsx from "clsx";
import { LogoMark } from "@/components/Logo";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/analytics", label: "Website Performance", icon: BarChart3 },
];

export function AdminNav({ newCount }: { newCount: number }) {
  const pathname = usePathname();
  return (
    <aside className="flex w-full shrink-0 flex-col bg-aqua-900 text-aqua-50 lg:sticky lg:top-0 lg:h-screen lg:w-64">
      <div className="flex items-center gap-3 px-6 py-6">
        <LogoMark className="h-9 w-9" />
        <div className="leading-tight">
          <p className="font-serif text-xl font-semibold text-gold-200">Dentaleze</p>
          <p className="text-[0.65rem] uppercase tracking-[0.25em] text-aqua-200">Admin Panel</p>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:pb-0">
        {items.map((it) => {
          const active = it.href === "/admin" ? pathname === "/admin" : pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={clsx(
                "flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                active ? "bg-white/10 text-white shadow-inner ring-1 ring-gold-300/30" : "text-aqua-100/80 hover:bg-white/5 hover:text-white"
              )}
            >
              <it.icon className={clsx("h-[18px] w-[18px]", active && "text-gold-300")} aria-hidden />
              {it.label}
              {it.href === "/admin/leads" && newCount > 0 && (
                <span className="ml-auto rounded-full bg-gold-400 px-2 py-0.5 text-xs font-semibold text-aqua-900">{newCount}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="hidden space-y-1 border-t border-white/10 p-3 lg:block">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-aqua-100/80 hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" aria-hidden /> View website
        </a>
        <form action="/api/admin/logout" method="post">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-aqua-100/80 hover:bg-white/5 hover:text-white">
            <LogOut className="h-4 w-4" aria-hidden /> Log out
          </button>
        </form>
      </div>
    </aside>
  );
}
