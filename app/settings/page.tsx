import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {AppShell} from "@/components/layout/app-shell";
import {updateProfileAction} from "@/app/auth/actions";
type Props={searchParams:Promise<{saved?:string;error?:string}>};
export default async function SettingsPage({searchParams}:Props){
  const params=await searchParams;const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");
  const profile=await profileService.getCurrent();
  return <AppShell email={user.email??""}><section className="space-y-3">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-lime-300">PREFERÊNCIAS</p><h1 className="text-3xl font-semibold">Configurações</h1>
    <form action={updateProfileAction} className="mt-8 max-w-xl space-y-4 rounded-xl border border-zinc-800 p-6">
      {params.saved&&<p className="text-sm text-lime-200">Preferências atualizadas.</p>}
      {params.error&&<p role="alert" className="text-sm text-red-300">Não foi possível salvar as preferências.</p>}
      <label className="block space-y-2 text-sm"><span>Nome</span><input required name="fullName" defaultValue={profile?.full_name??""} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"/></label>
      <label className="block space-y-2 text-sm"><span>Idioma</span><select name="locale" defaultValue={profile?.locale??"pt-BR"} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="pt-BR">Português (Brasil)</option><option value="en-US">English</option><option value="es-ES">Español</option></select></label>
      <label className="block space-y-2 text-sm"><span>Fuso horário</span><input required name="timezone" defaultValue={profile?.timezone??"America/Sao_Paulo"} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"/></label>
      <label className="block space-y-2 text-sm"><span>Moeda</span><select name="preferredCurrency" defaultValue={profile?.preferred_currency??"BRL"} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="BRL">BRL — Real</option><option value="USD">USD — Dólar</option><option value="EUR">EUR — Euro</option><option value="PEN">PEN — Sol peruano</option></select></label>
      <button className="h-11 rounded-md bg-lime-300 px-6 text-sm font-semibold text-zinc-950">Salvar alterações</button>
    </form>
  </section></AppShell>;
}
