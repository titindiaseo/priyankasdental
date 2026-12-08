import { Phone, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { pageFaqs } from "@/data/faqs";
import { PageHero, JsonLd } from "@/components/ui";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { LeadForm } from "@/components/LeadForm";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const path = "/book-appointment";
const title = "Book a Dental Appointment Online | Dentaleze Dental Clinic";
const description =
  "Book your dental appointment online with Dr. Priyanka at Dentaleze Dental Clinic. Choose your treatment, date and time — we confirm by phone or WhatsApp.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Book Appointment", path }];

export const metadata = pageMeta({ title, description, path });

export default function BookPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            ...webPageSchema({ path, name: title, description, type: "WebPage" }),
            potentialAction: { "@type": "ReserveAction", target: { "@type": "EntryPoint", urlTemplate: `${site.url}${path}` }, name: "Book a dental appointment" },
          },
          breadcrumbSchema(crumbs)
        )}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Appointments"
        h1="Book Your Dental Appointment"
        lead="Request an appointment with Dr. Priyanka in under a minute. Choose your treatment and preferred time, and our team will confirm your visit by phone or WhatsApp."
      />

      <section aria-label="Appointment form" className="section pt-8">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div data-reveal>
            <LeadForm variant="appointment" />
          </div>
          <aside className="space-y-5" data-reveal>
            <div className="card">
              <h2 className="font-serif text-2xl font-semibold text-ink">Prefer to talk?</h2>
              <p className="mt-2 text-ink-soft">Call or WhatsApp us during clinic hours.</p>
              <div className="mt-5 grid gap-3">
                <a href={site.phoneHref} className="btn-primary justify-center"><Phone className="h-4 w-4" aria-hidden /> {site.phone}</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp us
                </a>
              </div>
            </div>
            <div className="card">
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink"><Clock className="h-5 w-5 text-gold-500" aria-hidden /> Clinic hours</h2>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span className="font-medium text-ink">{h.open} – {h.close}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-aqua-900 p-6 text-aqua-50">
              <ShieldCheck className="h-7 w-7 text-gold-300" aria-hidden />
              <p className="mt-3 text-sm leading-relaxed">Your details are used only to arrange your visit. We never sell or share your information.</p>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection faqs={pageFaqs.book} title="Booking questions, answered" />
      <CtaSection title="Have a dental emergency?" text="For severe pain, swelling or a broken tooth, call or WhatsApp us now so we can see you as soon as possible." />
    </>
  );
}
