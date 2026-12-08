import { notFound } from "next/navigation";
import { Check, Clock3, CalendarDays, AlertCircle, HeartPulse } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { services, getService } from "@/data/services";
import { site } from "@/lib/site";
import { PageHero, SectionHeading, JsonLd } from "@/components/ui";
import { ServiceCards } from "@/components/ServiceCards";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { LeadForm } from "@/components/LeadForm";
import { ServiceIcon } from "@/components/ServiceIcon";
import { breadcrumbSchema, graph, procedureSchema, webPageSchema } from "@/lib/schema";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Treatments", path: "/services" }, { name: s.name, path }];

  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema({ path, name: s.metaTitle, description: s.metaDescription }), mainEntity: { "@id": procedureSchema(s)["@id"] } },
          procedureSchema(s),
          breadcrumbSchema(crumbs)
        )}
      />
      <PageHero crumbs={crumbs} eyebrow="Treatment" h1={s.h1} lead={s.excerpt}>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2"><Clock3 className="h-4 w-4 text-aqua-600" aria-hidden /> {s.duration}</span>
          <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2"><CalendarDays className="h-4 w-4 text-aqua-600" aria-hidden /> {s.visits}</span>
          <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2"><HeartPulse className="h-4 w-4 text-aqua-600" aria-hidden /> Treated by {site.doctor.name}</span>
        </div>
      </PageHero>

      {/* Answer-first block for AEO */}
      <section aria-labelledby="what-is" className="pb-6 pt-8">
        <div className="container-x">
          <div className="prose-answer mx-auto max-w-4xl" data-reveal>
            <h2 id="what-is" className="mb-3 flex items-center gap-3 font-serif text-3xl font-semibold text-ink">
              <ServiceIcon name={s.icon} className="h-7 w-7 text-gold-500" /> What is {s.name.toLowerCase()}?
            </h2>
            <p>{s.answer}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits-heading" className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="card" data-reveal>
            <h2 id="benefits-heading" className="font-serif text-3xl font-semibold text-ink">Benefits of {s.name.toLowerCase()}</h2>
            <ul className="mt-6 space-y-4">
              {s.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-ink-soft">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-aqua-500 text-white"><Check className="h-3.5 w-3.5" aria-hidden /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="card bg-gradient-to-br from-ivory-100 to-white" data-reveal>
            <h2 className="font-serif text-3xl font-semibold text-ink">Do you need {s.name.toLowerCase()}?</h2>
            <p className="mt-2 text-ink-soft">Common signs that it may be time to see us:</p>
            <ul className="mt-5 space-y-4">
              {s.signs.map((b) => (
                <li key={b} className="flex gap-3 text-ink-soft">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section bg-aqua-50/60">
        <div className="container-x">
          <SectionHeading id="process-heading" eyebrow="Step by Step" title={`How ${s.name.toLowerCase()} is done at Dentaleze`} center />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className="card card-hover relative pt-10">
                <span className="absolute -top-5 left-7 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-serif text-lg font-semibold text-white shadow-lg">
                  {i + 1}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-ink">{st.title}</h3>
                <p className="mt-2 text-ink-soft">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="aftercare-heading" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <SectionHeading id="aftercare-heading" eyebrow="Aftercare" title="Recovery & aftercare tips" />
            <ul className="-mt-4 space-y-4">
              {s.aftercare.map((a) => (
                <li key={a} className="flex gap-3 rounded-2xl bg-mist-50 p-4 text-ink-soft">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-aqua-600" aria-hidden /> {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-muted">
              This information is general guidance. Your exact treatment plan is decided after an examination with {site.doctor.name}.
            </p>
          </div>
          <div data-reveal>
            <h2 className="mb-5 font-serif text-3xl font-semibold text-ink">Book {s.name.toLowerCase()}</h2>
            <LeadForm variant="appointment" defaultService={s.name} compact />
          </div>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="section bg-gradient-to-b from-white to-ivory-100 pt-0">
        <div className="container-x">
          <SectionHeading id="related-heading" eyebrow="Explore More" title="Other treatments you may need" center />
          <ServiceCards exclude={s.slug} />
        </div>
      </section>

      <FaqSection faqs={s.faqs} title={`${s.name}: frequently asked questions`} />
      <CtaSection title={`Considering ${s.name.toLowerCase()}?`} text={`Book a consultation with ${site.doctor.name} to find out if it's right for you — with a clear plan and estimate before you decide.`} />
    </>
  );
}
