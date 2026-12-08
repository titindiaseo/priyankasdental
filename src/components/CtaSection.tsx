import Link from "next/link";
import { CalendarHeart, Phone, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { Swoosh } from "./ui";

export function CtaSection({
  title = "Ready for a healthier, happier smile?",
  text = "Book a calm, unhurried visit with Dr. Priyanka. We'll listen first, explain everything clearly and plan care that suits you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-mist-50 pb-20 pt-4 md:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-aqua-600 via-aqua-700 to-aqua-900 px-6 py-14 text-center shadow-glow md:px-16 md:py-20">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full border border-gold-300/20" />
          <div className="pointer-events-none absolute right-24 top-10 h-40 w-40 rounded-full bg-gold-400/20 blur-3xl" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">Your smile, our care</p>
          <h2 id="cta-heading" className="relative mx-auto mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            {title}
          </h2>
          <Swoosh className="relative mx-auto mt-3" />
          <p className="relative mx-auto mt-5 max-w-2xl text-lg text-aqua-50/90">{text}</p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-appointment" className="btn-gold">
              <CalendarHeart className="h-5 w-5" aria-hidden /> Book Your Visit
            </Link>
            <a href={site.phoneHref} className="btn-glass">
              <Phone className="h-5 w-5" aria-hidden /> Call Now
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-glass">
              <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
