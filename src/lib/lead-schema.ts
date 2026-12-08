import { z } from "zod";
import { services } from "@/data/services";

export const serviceOptions = [...services.map((s) => s.name), "General Check-up / Consultation", "Dental Emergency", "Other"];
export const timeSlots = ["Morning (10am – 1pm)", "Afternoon (1pm – 4pm)", "Evening (4pm – 8pm)"];

const phone = z
  .string()
  .trim()
  .refine((v) => /^[+]?[\d\s-]{10,16}$/.test(v) && v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number");

export const leadSchema = z
  .object({
    type: z.enum(["appointment", "contact"]),
    name: z.string().trim().min(2, "Please enter your name").max(80),
    phone,
    email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email")]),
    service: z.string().max(80).optional().default(""),
    preferredDate: z.string().max(20).optional().default(""),
    preferredTime: z.string().max(40).optional().default(""),
    message: z.string().trim().max(1000, "Please keep your message under 1000 characters").optional().default(""),
    consent: z.boolean().refine((v) => v, "Please agree so we can contact you"),
    // anti-spam + attribution (filled automatically)
    website: z.string().max(0).optional().default(""), // honeypot: must stay empty
    startedAt: z.number().optional(),
    sourcePage: z.string().max(200).optional().default(""),
    landingPage: z.string().max(200).optional().default(""),
    utmSource: z.string().max(100).optional().default(""),
    utmMedium: z.string().max(100).optional().default(""),
    utmCampaign: z.string().max(100).optional().default(""),
    referrer: z.string().max(300).optional().default(""),
  })
  .superRefine((d, ctx) => {
    if (d.type === "appointment") {
      if (!d.service) ctx.addIssue({ code: "custom", path: ["service"], message: "Please choose a treatment" });
      if (!d.preferredDate) ctx.addIssue({ code: "custom", path: ["preferredDate"], message: "Please choose a date" });
      if (!d.preferredTime) ctx.addIssue({ code: "custom", path: ["preferredTime"], message: "Please choose a time" });
    } else if (!d.message || d.message.length < 5) {
      ctx.addIssue({ code: "custom", path: ["message"], message: "Please write a short message" });
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type LeadParsed = z.output<typeof leadSchema>;
