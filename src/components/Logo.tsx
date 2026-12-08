import Link from "next/link";
import clsx from "clsx";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3c991" />
          <stop offset=".55" stopColor="#b8934a" />
          <stop offset="1" stopColor="#8a6a30" />
        </linearGradient>
      </defs>
      <path
        d="M20 7C12 7 8 13.5 8 21.5c0 8 4 12.5 6 20.5 2 8 3 15.5 8 15.5s4.5-12 10-12 5 12 10 12 6-7.5 8-15.5 6-12.5 6-20.5C56 13.5 52 7 44 7c-5 0-8 3.2-12 3.2S25 7 20 7Z"
        fill="none"
        stroke="url(#logo-gold)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M3 47c16-8 37-13 59-14" fill="none" stroke="url(#logo-gold)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={clsx("group flex items-center gap-2.5", className)} aria-label="Dentaleze Dental Clinic — home">
      <LogoMark className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className={clsx("font-serif text-[1.6rem] font-semibold tracking-wide", light ? "text-gold-200" : "text-gold-600")}>
          Dentaleze
        </span>
        <span className={clsx("text-[0.68rem] font-medium uppercase tracking-[0.28em]", light ? "text-aqua-100" : "text-ink-soft")}>
          Dental Clinic
        </span>
      </span>
    </Link>
  );
}
