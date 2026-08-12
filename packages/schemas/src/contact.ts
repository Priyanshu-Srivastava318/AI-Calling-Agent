import { z } from "zod";

export const ContactStatus = z.enum([
  "new",
  "contacted",
  "interested",
  "qualified",
  "meeting_booked",
  "not_interested",
  "call_back_later",
]);

export const ContactSchema = z.object({
  id: z.string().uuid().optional(),
  organization_id: z.string().uuid().optional(),
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(6, "Valid phone number is required"),
  email: z.string().email().optional().or(z.literal("")),
  company: z.string().optional(),
  status: ContactStatus.default("new"),
  notes: z.string().optional(),
});

export const CreateContactSchema = ContactSchema.omit({
  id: true,
  organization_id: true,
});

export type Contact = z.infer<typeof ContactSchema>;
export type CreateContactInput = z.infer<typeof CreateContactSchema>;
