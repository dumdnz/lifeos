import Link from "next/link";
import {Activity,CircleUserRound,LayoutDashboard,Settings} from "lucide-react";
import {signOutAction} from "@/app/auth/actions";
const navigation=[
  {href:"/dashboard",label:"Visão geral",icon:LayoutDashboard},
  {href:"/profile",label:"Perfil",icon:CircleUserRound},
  {href:"/settings",label:"Configurações",icon:Settings}
];
export function AppShell({children,email,accentColor="#a3e635"}:{children:React.ReactNode;email:string;accentColor?:string}){
  return <div className="min-h-screen bg-zinc-950 md:flex" style={{"--accent":accentColor} as React.CSSProperties}>
    <aside className="hidden w-64 shrink-0 border-r border-zinc-800 px-5 py-7 md:flex md:flex-col">
      <Link href="/dashboard" className="accent-text mb-12 text-sm font-bold tracking-[0.3em]">LIFE OS</Link>
      <nav className="space-y-1">{navigation.map(({href,label,icon:Icon})=><Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"><Icon size={18}/>{label}</Link>)}</nav>
      <div className="mt-auto space-y-4 border-t border-zinc-800 pt-5"><p className="truncate text-xs text-zinc-500">{email}</p><form action={signOutAction}><button className="text-sm text-zinc-400 hover:text-white">Sair</button></form></div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="flex h-16 items-center justify-between border-b border-zinc-800 px-5 sm:px-8">
        <Link href="/dashboard" className="accent-text text-xs font-bold tracking-[0.3em] md:hidden">LIFE OS</Link>
        <span className="hidden text-xs text-zinc-500 md:block">PERSONAL LIFE OPERATING SYSTEM</span>
        <div className="flex items-center gap-2 text-xs text-zinc-400"><Activity size={15}/>{email}</div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 pb-28 pt-8 sm:px-8 md:pb-10">{children}</main>
    </div>
    <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-zinc-800 bg-zinc-950/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur md:hidden">
      {navigation.map(({href,label,icon:Icon})=><Link key={href} href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] text-zinc-400 hover:text-white"><Icon size={19}/>{label}</Link>)}
      <div className="col-span-3 flex justify-center pb-1"><form action={signOutAction}><button className="text-[11px] text-zinc-500">Sair</button></form></div>
    </nav>
  </div>;
}
