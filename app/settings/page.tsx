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
  if(!profile||!profile.onboarding_completed)redirect("/onboarding");
  const savedAccent=profile.preferences.accentColor;
  const accentColor=typeof savedAccent==="string"&&["#a3e635","#38bdf8","#c084fc","#fb923c"].includes(savedAccent)?savedAccent:"#a3e635";
  return <AppShell email={user.email??""} accentColor={accentColor}><section className="space-y-3">
    <p className="accent-text text-xs font-semibold uppercase tracking-[0.25em]">PREFERÊNCIAS</p><h1 className="text-3xl font-semibold">Configurações</h1>
    <form action={updateProfileAction} className="mt-8 max-w-xl space-y-4 rounded-xl border border-zinc-800 p-6">
      {params.saved&&<p className="text-sm text-lime-200">Preferências atualizadas.</p>}
      {params.error&&<p role="alert" className="text-sm text-red-300">Não foi possível salvar as preferências.</p>}
      <label className="block space-y-2 text-sm"><span>Nome</span><input required name="fullName" defaultValue={profile.full_name??""} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"/></label>
      <label className="block space-y-2 text-sm"><span>Idioma</span><select name="locale" defaultValue={profile.locale} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="pt-BR">Português (Brasil)</option><option value="en-US">English</option><option value="es-ES">Español</option></select></label>
      <label className="block space-y-2 text-sm"><span>Fuso horário</span><input required name="timezone" defaultValue={profile.timezone} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"/></label>
      <label className="block space-y-2 text-sm"><span>Moeda</span><select name="preferredCurrency" defaultValue={profile.preferred_currency} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="BRL">BRL — Real</option><option value="USD">USD — Dólar</option><option value="EUR">EUR — Euro</option><option value="PEN">PEN — Sol peruano</option></select></label>
      <label className="block space-y-2 text-sm"><span>Cor de destaque</span><select name="accentColor" defaultValue={accentColor} className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="#a3e635">Lima</option><option value="#38bdf8">Azul</option><option value="#c084fc">Violeta</option><option value="#fb923c">Laranja</option></select></label>
      <button className="accent-bg h-11 rounded-md px-6 text-sm font-semibold">Salvar alterações</button>
    </form>
    <section className="mt-8 max-w-xl rounded-xl border border-zinc-800 p-6">
      <h2 className="text-sm font-medium">Notificações</h2>
      {/* TODO: [fase 7] Implement per-user notification preferences after the notification delivery service exists. */}
      <p className="mt-2 text-sm leading-6 text-zinc-400">A configuração e a entrega de notificações serão implementadas na Fase 7. Nenhuma preferência de notificação é apresentada como funcional antes dessa integração.</p>
    </section>
  </section></AppShell>;
}
