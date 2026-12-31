import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/auth/actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10">
      <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-zinc-800 pb-6">
        <div><p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS</p><h1 className="mt-2 text-2xl font-semibold">Visão geral</h1></div>
        <form action={signOutAction}><button className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-500 hover:text-white">Sair</button></form>
      </header>
      <section className="mx-auto max-w-5xl py-16">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-8">
          <h2 className="text-lg font-medium">Seu espaço está pronto para começar.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Ainda não há objetivos, projetos ou atividades registrados. Os módulos serão habilitados nas próximas fases.</p>
        </div>
      </section>
    </main>
  );
}
