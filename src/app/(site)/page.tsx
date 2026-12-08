import Image from "next/image";
import Link from "next/link";
import { CalendarHeart, HeartHandshake, ShieldCheck, Sparkles, Smile, Clock3, Stethoscope, Leaf, ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { pageFaqs } from "@/data/faqs";
import { SectionHeading, Swoosh, Wave, JsonLd, Eyebrow } from "@/components/ui";
import { ServiceCards } from "@/components/ServiceCards";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { LeadForm } from "@/components/LeadForm";
import { graph, webPageSchema } from "@/lib/schema";

const title = "Dentaleze Dental Clinic | Woman-Led Dentist, Dr. Priyanka";
const description =
  "Dentaleze Dental Clinic, headed by Dr. Priyanka, offers gentle preventive, cosmetic and restorative dentistry — cleaning, root canals, implants, whitening, braces and kids' care. Book today.";

export const metadata = pageMeta({ title, description, path: "/" });

const reasons = [
  { icon: HeartHandshake, title: "Woman-led, patient-first", text: "Headed by Dr. Priyanka, with a calm and caring approach that puts you at ease." },
  { icon: ShieldCheck, title: "Strict sterilisation", text: "Instruments sterilised between patients and single-use items wherever possible." },
  { icon: Leaf, title: "Prevention first", text: "We focus on keeping teeth healthy for life, recommending only what you truly need." },
  { icon: Sparkles, title: "Modern, gentle techniques", text: "Rotary root canals, tooth-coloured fillings and careful anaesthesia for comfort." },
  { icon: Clock3, title: "Unhurried appointments", text: "Time to listen, explain your options clearly and answer every question." },
  { icon: Smile, title: "Care for the whole family", text: "From a child's first visit to seniors' dentures and implants — all in one place." },
];

const visitSteps = [
  { n: "01", title: "Book your visit", text: "Use the form, call or WhatsApp. We confirm a time that suits you." },
  { n: "02", title: "Listen & examine", text: "Dr. Priyanka hears your concerns and examines your teeth and gums gently." },
  { n: "03", title: "Clear plan & cost", text: "You get your options, timelines and a clear estimate — no pressure." },
  { n: "04", title: "Comfortable care", text: "Treatment at your pace, followed by simple aftercare and reminders." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: "/", name: title, description, type: "WebPage" }))} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-aqua-50 via-mist-50 to-ivory-50">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <div className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-aqua-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-gold-200/50 blur-3xl" />

        <div className="container-x relative grid items-center gap-14 pb-10 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16 lg:pt-20">
          <div>
            <Eyebrow>Woman-led dental care</Eyebrow>
            <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
              Gentle Dentistry at <span className="bg-gradient-to-r from-aqua-600 to-aqua-400 bg-clip-text text-transparent">Dentaleze</span>{" "}
              Dental Clinic
            </h1>
            <Swoosh className="mt-4 w-64" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
              Dentaleze Dental Clinic is a calm, woman-led practice headed by <strong className="font-semibold text-ink">{site.doctor.name}, Dental Surgeon</strong>.
              We provide preventive, cosmetic and restorative dental care for adults and children — explained clearly and delivered gently.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary px-7 py-4 text-base">
                <CalendarHeart className="h-5 w-5" aria-hidden /> Book Appointment
              </Link>
              <Link href="/services" className="btn-outline px-7 py-4 text-base">
                Explore Treatments <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink-soft">
              {["Preventive dentistry for a lifetime", "Sterilised & safe", "Kids welcome"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-aqua-500 text-[10px] text-white" aria-hidden>✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-t-[12rem] rounded-b-[3rem] border border-gold-300/60" aria-hidden />
            <div className="relative overflow-hidden rounded-t-[11rem] rounded-b-[2.5rem] shadow-glow ring-8 ring-white">
              <Image
                src="/images/dr-priyanka-dentaleze-dental-clinic.jpg"
                alt="Dr. Priyanka, Dental Surgeon and head of Dentaleze Dental Clinic, with a smiling patient in the dental chair"
                width={1213}
                height={1296}
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="glass-card absolute -left-4 bottom-10 flex animate-float items-center gap-3 px-5 py-4 sm:-left-10">
              <div className="icon-badge h-11 w-11"><Stethoscope className="h-5 w-5" aria-hidden /></div>
              <div>
                <p className="font-serif text-lg font-semibold leading-tight text-ink">{site.doctor.name}</p>
                <p className="text-xs text-ink-muted">Dental Surgeon · Head of Clinic</p>
              </div>
            </div>
            <div className="glass-card absolute -right-2 bottom-8 hidden px-5 py-4 [animation-delay:1.5s] sm:block sm:animate-float">
              <p className="font-serif text-lg italic text-gold-600">{site.tagline}</p>
            </div>
          </div>
        </div>
        <Wave />
      </section>

      {/* AEO quick answer */}
      <section aria-labelledby="why-dentaleze" className="pb-4 pt-8">
        <div className="container-x">
          <div className="prose-answer mx-auto max-w-4xl" data-reveal>
            <h2 id="why-dentaleze" className="mb-3 font-serif text-3xl font-semibold text-ink">Why do patients choose Dentaleze Dental Clinic?</h2>
            <p>
              Patients choose Dentaleze for gentle, honest dentistry led by a woman dental surgeon. Dr. Priyanka focuses on prevention, saves natural
              teeth wherever possible, explains every option and cost before treatment, and follows strict sterilisation — in a calm clinic designed
              for anxious patients, children and families.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services-heading" className="section">
        <div className="container-x">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Treatments"
            title="Complete dental care under one roof"
            intro="From routine check-ups to complete smile makeovers, every treatment is planned around your comfort and long-term oral health."
            center
          />
          <ServiceCards />
        </div>
      </section>

      {/* MEET THE DOCTOR */}
      <section aria-labelledby="doctor-heading" className="relative overflow-hidden bg-gradient-to-br from-ivory-100 via-white to-aqua-50 py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto max-w-md" data-reveal>
            <div className="absolute -left-5 -top-5 h-full w-full rounded-[2.5rem] bg-gradient-to-br from-gold-200 to-aqua-100" aria-hidden />
            <Image
              src="/images/dr-priyanka-dental-surgeon.jpg"
              alt="Portrait of Dr. Priyanka, Dental Surgeon at Dentaleze Dental Clinic"
              width={752}
              height={1231}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="relative h-auto w-full rounded-[2.5rem] object-cover shadow-soft"
            />
          </div>
          <div data-reveal>
            <SectionHeading id="doctor-heading" eyebrow="Meet the Head of Clinic" title={`${site.doctor.name} — caring for smiles with a gentle touch`} />
            <p className="-mt-4 text-lg leading-relaxed text-ink-soft">
              {site.doctor.name} leads Dentaleze with a simple belief: dental visits should feel calm, respectful and clear. As a woman dental surgeon,
              she takes time to listen, explains every step and treats each patient — from toddlers to grandparents — with patience.
            </p>
            <div className="mt-8 border-l-4 border-gold-400 pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Our philosophy</p>
              <p className="mt-2 font-serif text-2xl italic leading-snug text-aqua-800">Preventive dentistry for a lifetime — keeping your natural teeth healthy, for good.</p>
            </div>
            <Link href="/about" className="btn-outline mt-8">
              More about {site.doctor.name} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section aria-labelledby="reasons-heading" className="section relative overflow-hidden bg-aqua-900">
        <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-aqua-600/40 blur-3xl" />
        <div className="container-x relative">
          <SectionHeading id="reasons-heading" eyebrow="The Dentaleze Difference" title="Care that feels calm from the moment you arrive" light center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.title} data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition hover:border-gold-300/50 hover:bg-white/10">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-aqua-900">
                  <r.icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-aqua-100/80">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRST VISIT + FORM */}
      <section aria-labelledby="visit-heading" className="section bg-gradient-to-b from-white to-aqua-50/60">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="visit-heading" eyebrow="Your First Visit" title="What happens at your first appointment?" intro="A relaxed, step-by-step visit — no rushing and no surprises." />
            <ol className="relative space-y-8 border-l-2 border-dashed border-aqua-200 pl-8">
              {visitSteps.map((s) => (
                <li key={s.n} data-reveal className="relative">
                  <span className="absolute -left-[3.15rem] grid h-10 w-10 place-items-center rounded-full bg-white font-serif text-lg font-semibold text-gold-600 shadow-soft ring-2 ring-gold-300">
                    {s.n}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal>
            <h3 className="mb-5 font-serif text-3xl font-semibold text-ink">Request an appointment</h3>
            <LeadForm variant="appointment" compact />
          </div>
        </div>
      </section>

      <FaqSection faqs={pageFaqs.home} title="Frequently asked questions about Dentaleze" intro="Quick answers about our clinic, treatments and appointments." />
      <CtaSection />
    </>
  );
}
