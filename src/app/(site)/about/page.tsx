import Image from "next/image";
import { Award, BookOpenCheck, HeartHandshake, ShieldCheck, Users, Baby } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { pageFaqs } from "@/data/faqs";
import { PageHero, SectionHeading, JsonLd } from "@/components/ui";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { breadcrumbSchema, doctorSchema, graph, webPageSchema } from "@/lib/schema";

const path = "/about";
const title = "About Dr. Priyanka, Dental Surgeon | Dentaleze Dental Clinic";
const description =
  "Meet Dr. Priyanka, Dental Surgeon and head of Dentaleze Dental Clinic — a calm, woman-led practice focused on gentle, preventive and honest dental care.";
const crumbs = [{ name: "Home", path: "/" }, { name: "About Dr. Priyanka", path }];

export const metadata = pageMeta({ title, description, path });

const values = [
  { icon: HeartHandshake, title: "Listen first", text: "Your concerns, fears and goals shape the plan — not the other way round." },
  { icon: BookOpenCheck, title: "Explain clearly", text: "We show you what we see and explain every option, timeline and cost." },
  { icon: ShieldCheck, title: "Safety always", text: "Strict sterilisation, careful medical history and single-use items." },
  { icon: Award, title: "Save natural teeth", text: "Conservative treatment first; extraction only when a tooth can't be saved." },
  { icon: Baby, title: "Child-friendly", text: "A patient, playful approach that helps children feel brave and relaxed." },
  { icon: Users, title: "Family care", text: "One trusted clinic for children, parents and grandparents." },
];

export default function AboutPage() {
  const d = site.doctor;
  const facts = [
    { label: "Role", value: d.title },
    ...(d.qualifications ? [{ label: "Qualifications", value: d.qualifications }] : []),
    ...(d.experienceYears ? [{ label: "Experience", value: `${d.experienceYears}+ years` }] : []),
    ...(d.registration ? [{ label: "Registration", value: d.registration }] : []),
    { label: "Focus", value: "Preventive, restorative & cosmetic dentistry" },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema({ path, name: title, description, type: "ProfilePage" }), mainEntity: { "@id": doctorSchema()["@id"] } },
          breadcrumbSchema(crumbs)
        )}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Woman-led dental care"
        h1="Meet Dr. Priyanka, Head of Dentaleze Dental Clinic"
        lead="Dr. Priyanka is a Dental Surgeon who leads Dentaleze Dental Clinic with a calm, preventive and patient-first approach — helping families keep healthy, natural smiles for life."
      />

      <section id="dr-priyanka" aria-labelledby="bio-heading" className="section pt-10">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28" data-reveal>
            <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[2.5rem] border-2 border-gold-300" aria-hidden />
            <Image
              src="/images/dr-priyanka-dental-surgeon.jpg"
              alt="Dr. Priyanka, Dental Surgeon, at Dentaleze Dental Clinic"
              width={752}
              height={1231}
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="relative h-auto w-full rounded-[2.5rem] object-cover shadow-soft"
            />
            <dl className="glass-card relative -mt-16 mx-4 grid gap-3 p-6">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 border-b border-aqua-100 pb-2 text-sm last:border-0 last:pb-0">
                  <dt className="text-ink-muted">{f.label}</dt>
                  <dd className="text-right font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal>
            <SectionHeading id="bio-heading" eyebrow="Her Story" title="A gentle, honest approach to dentistry" />
            <div className="-mt-4 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Dr. Priyanka leads Dentaleze Dental Clinic and personally oversees every patient&apos;s care. Her approach is simple: understand the person
                in the chair, treat the cause rather than only the symptom, and help each patient avoid future problems.
              </p>
              <p>
                Many patients — especially women, children and anyone who feels nervous about the dentist — feel more comfortable in a calm, woman-led
                clinic. At Dentaleze, appointments are unhurried, every step is explained, and you are always in control of the pace.
              </p>
              <p>
                Her focus areas include preventive dentistry, gentle root canal treatment, tooth-coloured restorations, cosmetic smile design and
                children&apos;s dentistry. Dentaleze&apos;s motto, <em className="font-serif text-xl text-gold-600">“Preventive Dentistry for a Lifetime”</em>, reflects her belief
                that the best treatment is the one you never need.
              </p>
            </div>

            <h2 className="mt-14 font-serif text-3xl font-semibold text-ink">What guides our care</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="card card-hover p-6">
                  <div className="icon-badge mb-4 h-12 w-12"><v.icon className="h-5 w-5" aria-hidden /></div>
                  <h3 className="font-serif text-xl font-semibold text-ink">{v.title}</h3>
                  <p className="mt-1 text-ink-soft">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={pageFaqs.about} title="Questions about Dr. Priyanka & the clinic" />
      <CtaSection title="Meet Dr. Priyanka in person" text="Book a relaxed consultation to discuss your teeth, your concerns and your goals — with clear answers and no pressure." />
    </>
  );
}
