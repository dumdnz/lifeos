import Link from "next/link";
import { requestPasswordResetAction } from "@/app/auth/actions";

type ForgotPasswordProps = { searchParams: Promise<{ error?: string; sent?: string }> };

export default async function ForgotPasswordPage({ searchParams }: ForgotPasswordProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-sm space-y-7">
        <header className="space-y-2"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS</p><h1 className="text-3xl font-semibold tracking-tight">Recuperar senha</h1><p className="text-sm text-zinc-400">Enviaremos um link para redefinição.</p></header>
        {params.sent && <p className="rounded-md border border-lime-400/30 p-3 text-sm text-lime-200">Se o endereço estiver cadastrado, você receberá as instruções por e-mail.</p>}
        {params.error && <p role="alert" className="rounded-md border border-red-400/30 p-3 text-sm text-red-200">Não foi possível solicitar a recuperação.</p>}
        <form action={requestPasswordResetAction} className="space-y-4">
          <label className="block space-y-2 text-sm"><span>E-mail</span><input required type="email" name="email" autoComplete="email" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <button className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950 hover:bg-lime-200">Enviar link</button>
        </form>
        <Link href="/login" className="block text-center text-sm text-zinc-400 hover:text-white">Voltar ao login</Link>
      </section>
    </main>
  );
}
