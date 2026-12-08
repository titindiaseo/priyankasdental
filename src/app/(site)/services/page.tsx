import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { pageFaqs } from "@/data/faqs";
import { services } from "@/data/services";
import { PageHero, SectionHeading, JsonLd } from "@/components/ui";
import { ServiceCards } from "@/components/ServiceCards";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const path = "/services";
const title = "Dental Treatments & Services | Dentaleze Dental Clinic";
const description =
  "Explore dental treatments at Dentaleze Dental Clinic: teeth cleaning, root canal treatment, dental implants, whitening, braces and aligners, kids' dentistry and smile makeovers.";
const crumbs = [{ name: "Home", path: "/" }, { name: "Treatments", path }];

export const metadata = pageMeta({ title, description, path });

const general = ["Dental check-ups & consultations", "Tooth-coloured fillings", "Gum disease treatment", "Tooth extraction", "Crowns & bridges", "Complete & partial dentures", "Night guards for grinding", "Sensitivity treatment"];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema({ path, name: title, description, type: "CollectionPage" }) },
          breadcrumbSchema(crumbs),
          {
            "@type": "ItemList",
            name: "Dental treatments at Dentaleze",
            itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: absoluteUrl(`/services/${s.slug}`) })),
          }
        )}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Our Treatments"
        h1="Dental Treatments at Dentaleze Dental Clinic"
        lead="Dentaleze offers complete family dentistry — preventive care, root canals, implants, whitening, braces and aligners, kids' dentistry and smile makeovers — each planned by Dr. Priyanka around your comfort and long-term health."
      />

      <section aria-labelledby="specialty-heading" className="section pt-8">
        <div className="container-x">
          <SectionHeading id="specialty-heading" eyebrow="Featured" title="Our key treatments" center />
          <ServiceCards />
        </div>
      </section>

      <section aria-labelledby="general-heading" className="section bg-gradient-to-br from-ivory-100 to-aqua-50">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            id="general-heading"
            eyebrow="General Dentistry"
            title="Everyday dental care for the whole family"
            intro="Alongside our featured treatments, we provide all the routine care your family needs to keep teeth and gums healthy."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {general.map((g) => (
              <li key={g} data-reveal className="glass-card flex items-center gap-3 px-5 py-4 font-medium text-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-gold-400" aria-hidden /> {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-4 pt-16">
        <div className="container-x text-center">
          <p className="text-lg text-ink-soft">
            Not sure which treatment you need?{" "}
            <Link href="/book-appointment" className="font-semibold text-aqua-700 underline underline-offset-4">Book a consultation</Link> and Dr. Priyanka will guide you.
          </p>
        </div>
      </section>

      <FaqSection faqs={pageFaqs.services} title="Common questions about our dental services" />
      <CtaSection />
    </>
  );
}
