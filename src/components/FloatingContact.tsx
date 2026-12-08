import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={site.phoneHref}
        aria-label="Call Dentaleze Dental Clinic"
        className="grid h-12 w-12 place-items-center rounded-full bg-white text-aqua-700 shadow-soft ring-1 ring-aqua-100 transition hover:-translate-y-0.5 md:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dentaleze on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:-translate-y-0.5"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
