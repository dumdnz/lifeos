"use client";
import {useState} from "react";
import {completeOnboardingAction} from "@/modules/profile/actions";
export function OnboardingWizard({initialLocale,initialTimezone,initialCurrency}:{initialLocale:string;initialTimezone:string;initialCurrency:string}){
  const [step,setStep]=useState(1);
  const [locale,setLocale]=useState(["pt-BR","en-US","es-ES"].includes(initialLocale)?initialLocale:"pt-BR");
  const [timezone,setTimezone]=useState(initialTimezone||"America/Sao_Paulo");
  const [currency,setCurrency]=useState(["BRL","USD","EUR","PEN"].includes(initialCurrency)?initialCurrency:"BRL");
  return <main className="flex min-h-screen items-center justify-center px-5 py-12">
    <form action={completeOnboardingAction} className="w-full max-w-lg space-y-8">
      <header className="space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS · CONFIGURAÇÃO INICIAL</p><div className="flex gap-2">{[1,2,3].map(n=><span key={n} className={`h-1 flex-1 rounded-full ${n<=step?"bg-lime-300":"bg-zinc-800"}`}/>)}</div><p className="text-xs text-zinc-500">Etapa {step} de 3</p></header>
      {step===1&&<section className="space-y-5"><h1 className="text-3xl font-semibold">Preferências básicas</h1>
        <label className="block space-y-2 text-sm"><span>Idioma</span><select value={locale} onChange={e=>setLocale(e.target.value)} className="h-12 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="pt-BR">Português (Brasil)</option><option value="en-US">English</option><option value="es-ES">Español</option></select></label>
        <label className="block space-y-2 text-sm"><span>Fuso horário</span><input required value={timezone} onChange={e=>setTimezone(e.target.value)} className="h-12 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"/></label>
        <label className="block space-y-2 text-sm"><span>Moeda</span><select value={currency} onChange={e=>setCurrency(e.target.value)} className="h-12 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3"><option value="BRL">BRL — Real</option><option value="USD">USD — Dólar</option><option value="EUR">EUR — Euro</option><option value="PEN">PEN — Sol peruano</option></select></label>
        <button type="button" onClick={()=>setStep(2)} className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950">Continuar</button>
      </section>}
      {step===2&&<section className="space-y-5"><h1 className="text-3xl font-semibold">Seu primeiro objetivo</h1><p className="text-sm leading-6 text-zinc-400">A criação de objetivos será habilitada na Fase 2, quando o módulo de organização estiver disponível.</p>
        {/* TODO: [fase 2] Replace this pending state with objective creation through objectivesService. */}
        <div className="rounded-lg border border-zinc-800 p-4"><p className="text-sm font-medium">Criar um objetivo</p><p className="mt-1 text-xs text-zinc-500">Pendente — Fase 2</p></div>
        <button type="button" onClick={()=>setStep(3)} className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950">Pular por enquanto</button></section>}
      {step===3&&<section className="space-y-5"><h1 className="text-3xl font-semibold">Navegação</h1><p className="text-sm leading-6 text-zinc-400">A navegação reúne sua visão geral, perfil e configurações. No celular, os acessos ficam na barra inferior; no desktop, na lateral.</p><ul className="space-y-2 text-sm text-zinc-300"><li>• Visão geral: resumo do seu espaço.</li><li>• Perfil: informações pessoais.</li><li>• Configurações: idioma, fuso horário e moeda.</li></ul><input type="hidden" name="locale" value={locale}/><input type="hidden" name="timezone" value={timezone}/><input type="hidden" name="preferredCurrency" value={currency}/><button type="submit" className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950">Concluir configuração</button></section>}
      {step>1&&<button type="button" onClick={()=>setStep(s=>s-1)} className="w-full text-sm text-zinc-500 hover:text-white">Voltar</button>}
    </form>
  </main>;
}
