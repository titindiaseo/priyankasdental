import Link from "next/link";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import type { Crumb } from "@/lib/schema";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Elegant gold swoosh echoing the Dentaleze logo */
export function Swoosh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 18" className={clsx("h-3 w-40", className)} aria-hidden="true">
      <defs>
        <linearGradient id="sw" x1="0" x2="1">
          <stop offset="0" stopColor="#e3c991" stopOpacity="0" />
          <stop offset=".35" stopColor="#d2b067" />
          <stop offset="1" stopColor="#977538" />
        </linearGradient>
      </defs>
      <path d="M2 15C60 4 140 1 218 6" fill="none" stroke="url(#sw)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={clsx("mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]", light ? "text-gold-300" : "text-aqua-600")}>
      <span className="h-px w-8 bg-current" aria-hidden /> {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
  light,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className={clsx("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={clsx("font-serif text-4xl font-semibold leading-tight md:text-5xl", light ? "text-white" : "text-ink")}>
        {title}
      </h2>
      <Swoosh className={clsx("mt-3", center && "mx-auto")} />
      {intro && <p className={clsx("mt-5 text-lg leading-relaxed", light ? "text-aqua-100" : "text-ink-soft")}>{intro}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-aqua-700">{c.name}</span>
            ) : (
              <Link href={c.path} className="hover:text-aqua-700">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Soft wave divider between sections */
export function Wave({ className, flip, fill = "#ffffff" }: { className?: string; flip?: boolean; fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={clsx("block h-12 w-full md:h-20", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <path d="M0 40C240 80 480 80 720 50S1200 0 1440 30V80H0Z" fill={fill} />
    </svg>
  );
}

/** Interior page hero with the page's single H1 */
export function PageHero({
  h1,
  lead,
  crumbs,
  eyebrow,
  children,
}: {
  h1: string;
  lead: string;
  crumbs: Crumb[];
  eyebrow?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-aqua-50 via-mist-50 to-ivory-50 pb-4 pt-10 md:pt-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-aqua-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="container-x relative pb-10">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.05] text-ink md:text-6xl">{h1}</h1>
        <Swoosh className="mt-4 w-56" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft md:text-xl">{lead}</p>
        {children}
      </div>
      <Wave fill="#ffffff" />
    </section>
  );
}
