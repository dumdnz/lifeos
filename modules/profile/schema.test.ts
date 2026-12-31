import {describe,expect,it} from "vitest";
import {onboardingSchema,profileUpdateSchema} from "@/modules/profile/schema";

describe("profile schemas",()=>{
  it("accepts valid onboarding preferences",()=>{
    expect(onboardingSchema.safeParse({
      locale:"pt-BR",timezone:"America/Sao_Paulo",preferredCurrency:"BRL"
    }).success).toBe(true);
  });
  it("rejects unsupported onboarding currencies",()=>{
    expect(onboardingSchema.safeParse({
      locale:"pt-BR",timezone:"America/Sao_Paulo",preferredCurrency:"XYZ"
    }).success).toBe(false);
  });
  it("requires a valid profile name and currency code",()=>{
    expect(profileUpdateSchema.safeParse({
      fullName:"",locale:"pt-BR",timezone:"America/Sao_Paulo",preferredCurrency:"BRL"
    }).success).toBe(false);
  });
});
