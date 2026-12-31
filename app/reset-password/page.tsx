import { updatePasswordAction } from "@/app/auth/actions";

type ResetPasswordProps = { searchParams: Promise<{ error?: string }> };

export default async function ResetPasswordPage({ searchParams }: ResetPasswordProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-sm space-y-7">
        <header className="space-y-2"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">LIFE OS</p><h1 className="text-3xl font-semibold tracking-tight">Nova senha</h1></header>
        {params.error && <p role="alert" className="rounded-md border border-red-400/30 p-3 text-sm text-red-200">Não foi possível atualizar a senha.</p>}
        <form action={updatePasswordAction} className="space-y-4">
          <label className="block space-y-2 text-sm"><span>Nova senha (mínimo 8 caracteres)</span><input required minLength={8} type="password" name="password" autoComplete="new-password" className="h-11 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 outline-none focus:border-lime-300" /></label>
          <button className="h-11 w-full rounded-md bg-lime-300 font-semibold text-zinc-950 hover:bg-lime-200">Atualizar senha</button>
        </form>
      </section>
    </main>
  );
}
