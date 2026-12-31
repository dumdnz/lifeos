"use server";
import {z} from "zod";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {accentColorSchema} from "@/modules/profile/schema";
const credentialsSchema=z.object({email:z.string().trim().email(),password:z.string().min(8)});
const signupSchema=credentialsSchema.extend({fullName:z.string().trim().min(1).max(120)});
export async function signInAction(formData:FormData){
  const parsed=credentialsSchema.safeParse({email:formData.get("email"),password:formData.get("password")});
  if(!parsed.success)redirect("/login?error=invalid");
  const supabase=await createClient();const {error}=await supabase.auth.signInWithPassword(parsed.data);
  if(error)redirect("/login?error=credentials");
  const next=formData.get("next");
  redirect(typeof next==="string"&&next.startsWith("/")&&!next.startsWith("//")?next:"/dashboard");
}
export async function signUpAction(formData:FormData){
  const parsed=signupSchema.safeParse({email:formData.get("email"),password:formData.get("password"),fullName:formData.get("fullName")});
  if(!parsed.success)redirect("/signup?error=invalid");
  const supabase=await createClient();
  const {error}=await supabase.auth.signUp({email:parsed.data.email,password:parsed.data.password,options:{
    data:{full_name:parsed.data.fullName},
    emailRedirectTo:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/auth/callback`
  }});
  if(error)redirect("/signup?error=signup");
  redirect("/login?registered=1");
}
export async function signOutAction(){
  const supabase=await createClient();await supabase.auth.signOut();redirect("/login");
}
export async function requestPasswordResetAction(formData:FormData){
  const email=z.string().email().safeParse(formData.get("email"));
  if(!email.success)redirect("/forgot-password?error=invalid");
  const supabase=await createClient();
  const {error}=await supabase.auth.resetPasswordForEmail(email.data,{redirectTo:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/auth/callback?next=/reset-password`});
  if(error)redirect("/forgot-password?error=request");
  redirect("/forgot-password?sent=1");
}
export async function updatePasswordAction(formData:FormData){
  const password=z.string().min(8).safeParse(formData.get("password"));
  if(!password.success)redirect("/reset-password?error=invalid");
  const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const {error}=await supabase.auth.updateUser({password:password.data});
  if(error)redirect("/reset-password?error=update");
  redirect("/dashboard");
}
export async function updateProfileAction(formData:FormData){
  const parsed=z.object({
    fullName:z.string().trim().min(1).max(120),locale:z.enum(["pt-BR","en-US","es-ES"]),
    timezone:z.string().trim().min(1).max(80),preferredCurrency:z.enum(["BRL","USD","EUR","PEN"]),
    accentColor:accentColorSchema
  }).safeParse({
    fullName:formData.get("fullName"),locale:formData.get("locale"),timezone:formData.get("timezone"),
    preferredCurrency:formData.get("preferredCurrency"),accentColor:formData.get("accentColor")
  });
  if(!parsed.success)redirect("/settings?error=invalid");
  try{
    const current=await profileService.getCurrent();
    await profileService.update({...parsed.data,preferences:{...(current?.preferences??{}),accentColor:parsed.data.accentColor}});
  }catch{redirect("/settings?error=save");}
  redirect("/settings?saved=1");
}
