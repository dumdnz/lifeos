import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {AppShell} from "@/components/layout/app-shell";
export default async function DashboardPage(){
  const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const profile=await profileService.getCurrent();
  if(!profile||!profile.onboarding_completed)redirect("/onboarding");
  const savedAccent=profile.preferences.accentColor;
  const accentColor=typeof savedAccent==="string"&&["#a3e635","#38bdf8","#c084fc","#fb923c"].includes(savedAccent)?savedAccent:"#a3e635";
  return <AppShell email={user.email??""} accentColor={accentColor}><section className="space-y-3">
    <p className="accent-text text-xs font-semibold uppercase tracking-[0.25em]">VISÃO GERAL</p><h1 className="text-3xl font-semibold tracking-tight">Seu espaço pessoal.</h1>
    {/* TODO: [fase 2] Replace the initial empty state with live objectives/projects/tasks/habits summaries. */}
    <div className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900/30 p-7"><h2 className="text-base font-medium">Ainda não há registros.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Objetivos, projetos, tarefas e hábitos aparecerão aqui quando forem criados. Nenhum dado de demonstração é exibido.</p></div>
  </section></AppShell>;
}
