import Image from "next/image";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {profileService} from "@/modules/profile/service";
import {updateAvatarAction} from "@/modules/profile/actions";
import {AppShell} from "@/components/layout/app-shell";
type Props={searchParams:Promise<{saved?:string;error?:string}>};
export default async function ProfilePage({searchParams}:Props){
  const params=await searchParams;const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");
  const profile=await profileService.getCurrent();
  if(!profile||!profile.onboarding_completed)redirect("/onboarding");
  const avatarUrl=await profileService.getAvatarSignedUrl(profile.avatar_url);
  const savedAccent=profile.preferences.accentColor;
  const accentColor=typeof savedAccent==="string"&&["#a3e635","#38bdf8","#c084fc","#fb923c"].includes(savedAccent)?savedAccent:"#a3e635";
  return <AppShell email={user.email??""} accentColor={accentColor}><section className="space-y-3">
    <p className="accent-text text-xs font-semibold uppercase tracking-[0.25em]">CONTA</p><h1 className="text-3xl font-semibold">Perfil</h1>
    <div className="mt-8 max-w-xl space-y-6 rounded-xl border border-zinc-800 p-6">
      <div className="flex items-center gap-4">
        {avatarUrl?<Image src={avatarUrl} alt="Foto do perfil" width={72} height={72} unoptimized className="h-[72px] w-[72px] rounded-full object-cover"/>:<div aria-label="Sem foto de perfil" className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-zinc-800 text-xl text-zinc-400">{(profile.full_name??user.email??"U").slice(0,1).toUpperCase()}</div>}
        <div><p className="text-sm font-medium">{profile.full_name||"Nome não informado"}</p><p className="mt-1 text-xs text-zinc-500">{user.email}</p></div>
      </div>
      {params.saved&&<p className="text-sm text-lime-200">Foto atualizada.</p>}
      {params.error&&<p role="alert" className="text-sm text-red-300">Não foi possível atualizar a foto. Use PNG, JPEG ou WebP de até 3 MB.</p>}
      <form action={updateAvatarAction} className="space-y-3">
        <label className="block space-y-2 text-sm"><span>Foto do perfil</span><input required type="file" name="avatar" accept="image/png,image/jpeg,image/webp" className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-800 file:px-3 file:py-2 file:text-xs file:text-white"/></label>
        <button className="h-10 rounded-md border border-zinc-700 px-4 text-sm hover:border-zinc-500">Enviar foto</button>
      </form>
      <div className="grid grid-cols-2 gap-5 border-t border-zinc-800 pt-5">
        <div><p className="text-xs text-zinc-500">Idioma</p><p className="mt-1 text-sm">{profile.locale}</p></div>
        <div><p className="text-xs text-zinc-500">Fuso horário</p><p className="mt-1 text-sm">{profile.timezone}</p></div>
      </div>
    </div>
  </section></AppShell>;
}
