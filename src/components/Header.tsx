"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Dr. Priyanka" },
  { href: "/services", label: "Treatments", children: true },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-aqua-100/70 bg-white/80 shadow-soft backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={clsx("nav-link inline-flex items-center gap-1", isActive(item.href) && "nav-link-active")}
                >
                  {item.label} <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 rounded-2xl border border-aqua-100 bg-white/95 p-2 opacity-0 shadow-soft backdrop-blur transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block rounded-xl px-4 py-2.5 text-sm text-ink-soft transition hover:bg-aqua-50 hover:text-aqua-700"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={clsx("nav-link", isActive(item.href) && "nav-link-active")}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-aqua-700">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </a>
          <Link href="/book-appointment" className="btn-primary">
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-aqua-100 bg-white/95 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="container-x flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 font-medium text-ink hover:bg-aqua-50">
                {item.label}
              </Link>
            ))}
            <div className="ml-3 grid gap-1 border-l border-aqua-100 pl-3">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-aqua-50">
                  {s.name}
                </Link>
              ))}
            </div>
            <Link href="/book-appointment" className="btn-primary mt-3 justify-center">
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
