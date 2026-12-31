"use server";
import {redirect} from "next/navigation";
import {z} from "zod";
import {profileService} from "@/modules/profile/service";
export async function completeOnboardingAction(formData:FormData){
  const parsed=z.object({
    locale:z.enum(["pt-BR","en-US","es-ES"]),timezone:z.string().trim().min(1).max(80),
    preferredCurrency:z.enum(["BRL","USD","EUR","PEN"])
  }).safeParse({locale:formData.get("locale"),timezone:formData.get("timezone"),preferredCurrency:formData.get("preferredCurrency")});
  if(!parsed.success)redirect("/onboarding?error=invalid");
  try{await profileService.completeOnboarding(parsed.data);}catch{redirect("/onboarding?error=save");}
  redirect("/dashboard");
}
const avatarSchema=z.custom<File>((value):value is File=>
  value instanceof File&&value.size>0&&value.size<=3*1024*1024&&["image/jpeg","image/png","image/webp"].includes(value.type)
);
export async function updateAvatarAction(formData:FormData){
  const parsed=avatarSchema.safeParse(formData.get("avatar"));
  if(!parsed.success)redirect("/profile?error=avatar");
  try{await profileService.updateAvatar(parsed.data);}catch{redirect("/profile?error=upload");}
  redirect("/profile?saved=1");
}
