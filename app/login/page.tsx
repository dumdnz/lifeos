import Link from "next/link";
import { signInAction } from "@/app/auth/actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string; registered?: string; next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-sm space-y-7">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS</p>
          <h1 className="text-3xl font-semibold tracking-tight">Entrar</h1>
          <p className="text-sm text-zinc-400">Acesse seu espaço pessoal.</p>
        </header>
        {params.registered && <p className="rounded-md border border-lime-400/30 p-3 text-sm text-lime-200">Conta criada. Se a confirmação por e-mail estiver habilitada, confirme seu endereço antes de entrar.</p>}
        {params.error && <p role="alert" className="rounded-md border border-red-400/30 p-3 text-sm text-red-200">Não foi possível entrar. Verifique os dados e tente novamente.</p>}
        <form action={signInAction} className="space-y-4">
          <input type="hidden" name="next" value={params.next ?? ""} />
          <label className="block space-y-2 text-sm"><span>E-mail</span><input required type="email" name="email" autoComplete="email" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <label className="block space-y-2 text-sm"><span>Senha</span><input required minLength={8} type="password" name="password" autoComplete="current-password" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <button className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950 hover:bg-lime-200">Entrar</button>
        </form>
        <div className="flex justify-between text-sm text-zinc-400"><Link href="/forgot-password" className="hover:text-white">Esqueci minha senha</Link><Link href="/signup" className="hover:text-white">Criar conta</Link></div>
      </section>
    </main>
  );
}
