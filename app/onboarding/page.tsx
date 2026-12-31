import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {OnboardingWizard} from "@/components/onboarding/onboarding-wizard";
export default async function OnboardingPage(){
  const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const profile=await profileService.getCurrent();
  if(profile?.onboarding_completed)redirect("/dashboard");
  return <OnboardingWizard initialLocale={profile?.locale??"pt-BR"} initialTimezone={profile?.timezone??"America/Sao_Paulo"} initialCurrency={profile?.preferred_currency??"BRL"}/>;
}
