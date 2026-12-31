import { z } from "zod";

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  locale: z.string().trim().min(2).max(20),
  timezone: z.string().trim().min(1).max(80),
  preferences: z.record(z.string(), z.unknown()).default({})
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
