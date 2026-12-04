import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(200).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(5).max(10000),
});

export function parseContactSubmission(payload: unknown) {
  const { company, ...input } = contactSchema.parse(payload);
  return { ...input, message: company ? `Company / organisation: ${company}\n\n${input.message}` : input.message };
}
