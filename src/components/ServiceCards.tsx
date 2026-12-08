import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCards({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {list.map((s, i) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          data-reveal
          style={{ transitionDelay: `${(i % 3) * 90}ms` }}
          className="card card-hover group relative w-full overflow-hidden sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aqua-50 transition-all duration-500 group-hover:scale-150 group-hover:bg-gold-200/40" />
          <div className="relative">
            <div className="icon-badge mb-5 transition group-hover:from-gold-200 group-hover:to-gold-300 group-hover:text-gold-700">
              <ServiceIcon name={s.icon} className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-ink">{s.name}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{s.excerpt}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-aqua-700">
              Learn more <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
