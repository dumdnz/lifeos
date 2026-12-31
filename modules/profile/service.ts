import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/modules/profile/types";
import { profileUpdateSchema, type ProfileUpdateInput } from "@/modules/profile/schema";

export const profileService = {
  async getCurrent(): Promise<Profile | null> {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return null;

    const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (error) throw new Error("Não foi possível carregar o perfil.");
    return data as Profile | null;
  },

  async update(input: ProfileUpdateInput): Promise<Profile> {
    const parsed = profileUpdateSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error("Sessão inválida.");

    const { data, error } = await supabase
      .from("profiles")
      .update({
        full_name: parsed.fullName,
        locale: parsed.locale,
        timezone: parsed.timezone,
        preferences: parsed.preferences,
        updated_at: new Date().toISOString()
      })
      .eq("id", user.id)
      .select("*")
      .single();

    if (error) throw new Error("Não foi possível atualizar o perfil.");
    return data as Profile;
  }
};
