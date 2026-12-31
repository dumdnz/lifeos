import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {AppShell} from "@/components/layout/app-shell";
export default async function ProfilePage(){
  const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const profile=await profileService.getCurrent();
  return <AppShell email={user.email??""}><section className="space-y-3">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-lime-300">CONTA</p><h1 className="text-3xl font-semibold">Perfil</h1>
    <div className="mt-8 max-w-xl rounded-xl border border-zinc-800 p-6">
      <p className="text-xs text-zinc-500">Nome</p><p className="mt-1 text-sm">{profile?.full_name||"Não informado"}</p>
      <p className="mt-5 text-xs text-zinc-500">E-mail</p><p className="mt-1 text-sm">{user.email}</p>
      <p className="mt-5 text-xs text-zinc-500">Idioma</p><p className="mt-1 text-sm">{profile?.locale??"pt-BR"}</p>
      <p className="mt-5 text-xs text-zinc-500">Fuso horário</p><p className="mt-1 text-sm">{profile?.timezone??"America/Sao_Paulo"}</p>
    </div>
  </section></AppShell>;
}
