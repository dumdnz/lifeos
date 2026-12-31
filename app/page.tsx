import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="w-full max-w-md space-y-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">LIFE OS</p>
        <h1 className="text-4xl font-semibold tracking-tight">Seu centro de comando pessoal.</h1>
        <p className="text-sm leading-6 text-zinc-400">
          A fundação está sendo configurada. Entre na sua conta para continuar.
        </p>
        <Link
          className="inline-flex h-11 items-center justify-center rounded-md bg-lime-300 px-6 text-sm font-semibold text-zinc-950 transition hover:bg-lime-200"
          href="/login"
        >
          Acessar conta
        </Link>
      </section>
    </main>
  );
}
