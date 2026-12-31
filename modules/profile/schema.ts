import {z} from "zod";
export const profileUpdateSchema=z.object({
  fullName:z.string().trim().min(1).max(120),locale:z.string().trim().min(2).max(20),
  timezone:z.string().trim().min(1).max(80),preferredCurrency:z.string().trim().length(3),
  preferences:z.record(z.string(),z.unknown()).default({})
});
export const onboardingSchema=z.object({
  locale:z.enum(["pt-BR","en-US","es-ES"]),timezone:z.string().trim().min(1).max(80),
  preferredCurrency:z.enum(["BRL","USD","EUR","PEN"])
});
export type ProfileUpdateInput=z.infer<typeof profileUpdateSchema>;
export type OnboardingInput=z.infer<typeof onboardingSchema>;
