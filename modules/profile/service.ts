import {createClient} from "@/lib/supabase/server";
import {onboardingSchema,profileUpdateSchema,type OnboardingInput,type ProfileUpdateInput} from "@/modules/profile/schema";
import type {Profile} from "@/modules/profile/types";
export const profileService={
  async getCurrent():Promise<Profile|null>{
    const supabase=await createClient();const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)return null;
    const {data,error}=await supabase.from("profiles").select("*").eq("id",user.id).maybeSingle();
    if(error)throw new Error("Não foi possível carregar o perfil.");
    return data as Profile|null;
  },
  async update(input:ProfileUpdateInput):Promise<Profile>{
    const parsed=profileUpdateSchema.parse(input);const supabase=await createClient();
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)throw new Error("Sessão inválida.");
    const {data,error}=await supabase.from("profiles").update({
      full_name:parsed.fullName,locale:parsed.locale,timezone:parsed.timezone,
      preferred_currency:parsed.preferredCurrency,preferences:parsed.preferences
    }).eq("id",user.id).select("*").single();
    if(error)throw new Error("Não foi possível atualizar o perfil.");
    return data as Profile;
  },
  async completeOnboarding(input:OnboardingInput):Promise<void>{
    const parsed=onboardingSchema.parse(input);const supabase=await createClient();
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)throw new Error("Sessão inválida.");
    const {error}=await supabase.from("profiles").update({
      locale:parsed.locale,timezone:parsed.timezone,preferred_currency:parsed.preferredCurrency,
      onboarding_completed:true
    }).eq("id",user.id);
    if(error)throw new Error("Não foi possível concluir a configuração inicial.");
  }
};
