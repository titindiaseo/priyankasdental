import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, fullAddress, whatsappLink } from "@/lib/site";
import { pageFaqs } from "@/data/faqs";
import { PageHero, JsonLd } from "@/components/ui";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { LeadForm } from "@/components/LeadForm";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const path = "/contact";
const title = "Contact & Directions | Dentaleze Dental Clinic";
const description =
  "Contact Dentaleze Dental Clinic — address, phone, WhatsApp, email, opening hours and map directions. Send us a message or book a visit with Dr. Priyanka.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path }];

export const metadata = pageMeta({ title, description, path });

export default function ContactPage() {
  const items = [
    { icon: MapPin, label: "Address", value: fullAddress, href: site.mapLink },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path, name: title, description, type: "ContactPage" }), breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Get in touch"
        h1="Contact Dentaleze Dental Clinic"
        lead={`Reach Dentaleze Dental Clinic by phone, WhatsApp, email or the form below. We're located at ${fullAddress}.`}
      />

      <section aria-label="Contact details" className="section pt-8">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="space-y-5" data-reveal>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {items.map((it) => (
                <a key={it.label} href={it.href} className="card card-hover block p-5">
                  <it.icon className="h-6 w-6 text-gold-500" aria-hidden />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">{it.label}</p>
                  <p className="mt-1 break-words font-medium text-ink">{it.value}</p>
                </a>
              ))}
            </div>
            <div className="card">
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink"><Clock className="h-5 w-5 text-gold-500" aria-hidden /> Opening hours</h2>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 border-b border-aqua-50 pb-2 last:border-0"><span>{h.days}</span><span className="font-medium text-ink">{h.open} – {h.close}</span></li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-3xl border border-aqua-100 shadow-soft">
              {site.mapEmbedUrl ? (
                <iframe
                  title="Map showing Dentaleze Dental Clinic location"
                  src={site.mapEmbedUrl}
                  className="h-80 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="grid h-72 place-items-center bg-gradient-to-br from-aqua-50 to-mist-100 p-8 text-center">
                  <div>
                    <MapPin className="mx-auto h-10 w-10 text-aqua-500" aria-hidden />
                    <p className="mt-3 font-medium text-ink">{fullAddress}</p>
                  </div>
                </div>
              )}
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white py-4 font-semibold text-aqua-700 hover:bg-aqua-50">
                <Navigation className="h-4 w-4" aria-hidden /> Get directions on Google Maps
              </a>
            </div>
          </div>

          <div data-reveal>
            <h2 className="mb-2 font-serif text-3xl font-semibold text-ink">Send us a message</h2>
            <p className="mb-6 text-ink-soft">
              Questions about a treatment, cost or timing? Write to us, or{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-aqua-700 underline underline-offset-2">chat on WhatsApp</a>.
            </p>
            <LeadForm variant="contact" />
          </div>
        </div>
      </section>

      <FaqSection faqs={pageFaqs.contact} title="Contact & visiting FAQs" />
      <CtaSection />
    </>
  );
}
