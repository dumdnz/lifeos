import {createClient} from "@/lib/supabase/server";
import {onboardingSchema,profileUpdateSchema,type OnboardingInput,type ProfileUpdateInput} from "@/modules/profile/schema";
import type {Profile} from "@/modules/profile/types";
import type {Json} from "@/types/database";
export const profileService={
  async getCurrent():Promise<Profile|null>{
    const supabase=await createClient();const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)return null;
    const {data,error}=await supabase.from("profiles").select("*").eq("id",user.id).maybeSingle();
    if(error)throw new Error("Não foi possível carregar o perfil.");
    if(data)return data as unknown as Profile;
    const metadataName=user.user_metadata?.full_name;
    const fullName=typeof metadataName==="string"?metadataName.trim().slice(0,120):null;
    const {data:created,error:createError}=await supabase.from("profiles").upsert({
      id:user.id,full_name:fullName
    }).select("*").single();
    if(createError)throw new Error("Não foi possível inicializar o perfil.");
    return created as unknown as Profile;
  },
  async getAvatarSignedUrl(path:string|null):Promise<string|null>{
    if(!path)return null;
    const supabase=await createClient();
    const {data,error}=await supabase.storage.from("avatars").createSignedUrl(path,3600);
    if(error)throw new Error("Não foi possível carregar a foto do perfil.");
    return data.signedUrl;
  },
  async update(input:ProfileUpdateInput):Promise<Profile>{
    const parsed=profileUpdateSchema.parse(input);const supabase=await createClient();
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)throw new Error("Sessão inválida.");
    const updateData={
      full_name:parsed.fullName,locale:parsed.locale,timezone:parsed.timezone,
      preferred_currency:parsed.preferredCurrency,
      ...(parsed.preferences===undefined?{}:{preferences:parsed.preferences as Json})
    };
    const {data,error}=await supabase.from("profiles").update(updateData).eq("id",user.id).select("*").single();
    if(error)throw new Error("Não foi possível atualizar o perfil.");
    return data as unknown as Profile;
  },
  async updateAvatar(file:File):Promise<void>{
    const supabase=await createClient();const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user)throw new Error("Sessão inválida.");
    const extension=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
    const path=`${user.id}/${crypto.randomUUID()}.${extension}`;
    const {error:uploadError}=await supabase.storage.from("avatars").upload(path,file,{
      contentType:file.type,upsert:false,cacheControl:"3600"
    });
    if(uploadError)throw new Error("Não foi possível enviar a foto.");
    const {error:updateError}=await supabase.from("profiles").update({avatar_url:path}).eq("id",user.id);
    if(updateError){
      await supabase.storage.from("avatars").remove([path]);
      throw new Error("Não foi possível salvar a foto no perfil.");
    }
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
