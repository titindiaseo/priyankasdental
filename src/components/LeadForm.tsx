"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import clsx from "clsx";
import { leadSchema, serviceOptions, timeSlots, type LeadInput } from "@/lib/lead-schema";
import { readLeadSource } from "./LeadSourceTracker";
import { whatsappLink } from "@/lib/site";

type Props = { variant: "appointment" | "contact"; defaultService?: string; compact?: boolean };

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

export function LeadForm({ variant, defaultService = "", compact }: Props) {
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState<LeadInput | null>(null);
  const [minDate, setMinDate] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      type: variant,
      name: "",
      phone: "",
      email: "",
      service: defaultService,
      preferredDate: "",
      preferredTime: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
    setValue("startedAt", Date.now());
  }, [setValue]);

  const onSubmit = async (data: LeadInput) => {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...readLeadSource(), sourcePage: pathname }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again or call us.");
      window.gtag?.("event", "generate_lead", { form_type: variant, service: data.service || "" });
      setSubmitted(data);
      setStatus("done");
      reset();
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "done" && submitted) {
    const text =
      variant === "appointment"
        ? `Hello Dentaleze, I just requested an appointment.\nName: ${submitted.name}\nTreatment: ${submitted.service}\nPreferred: ${submitted.preferredDate}, ${submitted.preferredTime}`
        : `Hello Dentaleze, I just sent a message from your website. My name is ${submitted.name}.`;
    return (
      <div role="status" className="glass-card p-8 text-center md:p-10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-aqua-500" aria-hidden />
        <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">Thank you, {submitted.name.split(" ")[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          {variant === "appointment"
            ? "Your appointment request has been received. Our team will call or WhatsApp you shortly to confirm your slot."
            : "Your message has been received. We'll get back to you soon."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="btn-primary bg-none !bg-[#25D366]">
            <MessageCircle className="h-4 w-4" aria-hidden /> Confirm faster on WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-outline">
            Send another
          </button>
        </div>
      </div>
    );
  }

  const isAppt = variant === "appointment";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={clsx("glass-card space-y-5", compact ? "p-6 md:p-8" : "p-6 md:p-10")}>
      <input type="hidden" {...register("type")} />
      {/* Honeypot — hidden from humans */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${variant}-name`} className="field-label">Full name *</label>
          <input id={`${variant}-name`} autoComplete="name" className="field" placeholder="Your name" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="field-error">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor={`${variant}-phone`} className="field-label">Phone / WhatsApp *</label>
          <input id={`${variant}-phone`} type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="+91 98xxx xxxxx" {...register("phone")} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="field-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className={clsx("grid gap-5", isAppt && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${variant}-email`} className="field-label">Email (optional)</label>
          <input id={`${variant}-email`} type="email" autoComplete="email" className="field" placeholder="you@example.com" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>
        {isAppt && (
          <div>
            <label htmlFor={`${variant}-service`} className="field-label">Treatment *</label>
            <select id={`${variant}-service`} className="field" {...register("service")} aria-invalid={!!errors.service}>
              <option value="">Select a treatment</option>
              {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.service && <p className="field-error">{errors.service.message}</p>}
          </div>
        )}
      </div>

      {isAppt && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${variant}-date`} className="field-label">Preferred date *</label>
            <input id={`${variant}-date`} type="date" min={minDate} className="field" {...register("preferredDate")} aria-invalid={!!errors.preferredDate} />
            {errors.preferredDate && <p className="field-error">{errors.preferredDate.message}</p>}
          </div>
          <div>
            <label htmlFor={`${variant}-time`} className="field-label">Preferred time *</label>
            <select id={`${variant}-time`} className="field" {...register("preferredTime")} aria-invalid={!!errors.preferredTime}>
              <option value="">Select a time</option>
              {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.preferredTime && <p className="field-error">{errors.preferredTime.message}</p>}
          </div>
        </div>
      )}

      {!compact && (
        <div>
          <label htmlFor={`${variant}-message`} className="field-label">{isAppt ? "Anything we should know? (optional)" : "Your message *"}</label>
          <textarea
            id={`${variant}-message`}
            rows={4}
            className="field resize-y"
            placeholder={isAppt ? "e.g. tooth pain on the left side, nervous patient, booking for my child…" : "How can we help?"}
            {...register("message")}
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className="field-error">{errors.message.message}</p>}
        </div>
      )}

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" className="mt-1 h-4 w-4 rounded border-aqua-300 accent-aqua-600" {...register("consent")} />
        <span>
          I agree to be contacted by Dentaleze by phone, WhatsApp or email about my enquiry, as described in the{" "}
          <a href="/privacy-policy" className="font-medium text-aqua-700 underline underline-offset-2">privacy policy</a>.
        </span>
      </label>
      {errors.consent && <p className="field-error -mt-3">{errors.consent.message}</p>}

      {status === "error" && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{serverError}</p>}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70">
        {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
        {status === "sending" ? "Sending…" : isAppt ? "Request Appointment" : "Send Message"}
      </button>
    </form>
  );
}
