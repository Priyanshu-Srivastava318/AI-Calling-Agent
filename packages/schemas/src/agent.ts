import { z } from "zod";

export const AgentSchema = z.object({
  id: z.string().uuid().optional(),
  organization_id: z.string().uuid().optional(),
  name: z.string().min(1, "Agent name is required"),
  prompt: z.string().optional(),
  greeting: z.string().optional(),
  language: z.string().default("en"),
  provider_agent_id: z.string().nullable().optional(),
});

export const CreateAgentSchema = AgentSchema.omit({
  id: true,
  organization_id: true,
  provider_agent_id: true,
});

export type Agent = z.infer<typeof AgentSchema>;
export type CreateAgentInput = z.infer<typeof CreateAgentSchema>;
