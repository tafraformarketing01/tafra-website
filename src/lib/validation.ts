import { z } from "zod";
import { services } from "@/content/services";

export const budgetCodes = ["lt1k", "1k-3k", "3k-10k", "10k-plus", "unsure"] as const;
export const marketCodes = ["eg", "sa", "ae", "kw", "qa", "gcc", "mena", "global"] as const;
const serviceIds = services.map((s) => s.id) as [string, ...string[]];

/** Shared between the client form and the API route. Error messages are keys into dictionary.contact.errors */
export const leadSchema = z.object({
  name: z.string().trim().min(2, "name").max(120, "name"),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().toLowerCase().email("email").max(200, "email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "phone"),
  service: z.enum([...serviceIds, "other"] as [string, ...string[]], { message: "service" }),
  budget: z.enum(budgetCodes, { message: "budget" }),
  market: z.enum(marketCodes, { message: "market" }),
  message: z.string().trim().min(20, "message").max(4000, "message"),
  locale: z.enum(["ar", "en"]).default("ar"),
  /** honeypot – must stay empty */
  website: z.string().max(0).optional().default(""),
  /** ms timestamp when the form was rendered (bot timing check) */
  startedAt: z.number().int().positive().optional(),
  /** marketing attribution */
  utm: z.record(z.string(), z.string().max(200)).optional(),
  page: z.string().max(500).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type LeadField = "name" | "email" | "phone" | "service" | "budget" | "market" | "message";
