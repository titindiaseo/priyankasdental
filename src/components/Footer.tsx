import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { site, fullAddress } from "@/lib/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden bg-aqua-900 text-aqua-50">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-aqua-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-gold-600/20 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-aqua-100/80">
            A calm, woman-led dental clinic headed by {site.doctor.name}. Preventive dentistry for a lifetime.
          </p>
          <p className="font-serif text-lg italic text-gold-300">{site.tagline}</p>
        </div>

        <div>
          <h2 className="footer-title">Treatments</h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="footer-link">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Clinic</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="footer-link">About Dr. Priyanka</Link></li>
            <li><Link href="/services" className="footer-link">All Treatments</Link></li>
            <li><Link href="/book-appointment" className="footer-link">Book Appointment</Link></li>
            <li><Link href="/contact" className="footer-link">Contact & Directions</Link></li>
            <li><Link href="/privacy-policy" className="footer-link">Privacy Policy</Link></li>
          </ul>
        </div>

        <address className="space-y-3 text-sm not-italic">
          <h2 className="footer-title">Visit Us</h2>
          <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />{fullAddress}</p>
          <p className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><a href={site.phoneHref} className="footer-link">{site.phone}</a></p>
          <p className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><a href={`mailto:${site.email}`} className="footer-link">{site.email}</a></p>
          <div className="flex gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
            <ul>
              {site.hours.map((h) => (
                <li key={h.days}>{h.days}: {h.open} – {h.close}</li>
              ))}
            </ul>
          </div>
        </address>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-aqua-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Information on this website is general and does not replace a dental examination.</p>
        </div>
      </div>
    </footer>
  );
}
