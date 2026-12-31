import Link from "next/link";
import { signUpAction } from "@/app/auth/actions";

type SignupPageProps = { searchParams: Promise<{ error?: string }> };

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-sm space-y-7">
        <header className="space-y-2"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS</p><h1 className="text-3xl font-semibold tracking-tight">Criar conta</h1><p className="text-sm text-zinc-400">Comece seu espaço pessoal.</p></header>
        {params.error && <p role="alert" className="rounded-md border border-red-400/30 p-3 text-sm text-red-200">Não foi possível criar a conta. Verifique os dados e tente novamente.</p>}
        <form action={signUpAction} className="space-y-4">
          <label className="block space-y-2 text-sm"><span>Nome</span><input required name="fullName" autoComplete="name" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <label className="block space-y-2 text-sm"><span>E-mail</span><input required type="email" name="email" autoComplete="email" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <label className="block space-y-2 text-sm"><span>Senha (mínimo 8 caracteres)</span><input required minLength={8} type="password" name="password" autoComplete="new-password" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <button className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950 hover:bg-lime-200">Criar conta</button>
        </form>
        <p className="text-center text-sm text-zinc-400">Já tem conta? <Link href="/login" className="text-white hover:text-lime-200">Entrar</Link></p>
      </section>
    </main>
  );
}
