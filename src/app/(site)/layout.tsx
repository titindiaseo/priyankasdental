import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { LeadSourceTracker } from "@/components/LeadSourceTracker";
import { RevealObserver } from "@/components/Reveal";
import { JsonLd } from "@/components/ui";
import { clinicSchema, doctorSchema, graph, websiteSchema } from "@/lib/schema";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <JsonLd data={graph(clinicSchema(), doctorSchema(), websiteSchema())} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <FloatingContact />
      <LeadSourceTracker />
      <RevealObserver />
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
