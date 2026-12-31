create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, avatar_url text,
  locale text not null default 'pt-BR',
  timezone text not null default 'America/Sao_Paulo',
  preferred_currency text not null default 'BRL' check(char_length(preferred_currency)=3),
  onboarding_completed boolean not null default false,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists profiles_updated_at_idx on public.profiles(updated_at desc);
alter table public.profiles enable row level security;
grant select,insert,update on public.profiles to authenticated;
create policy "profiles_select_own" on public.profiles for select to authenticated using(auth.uid()=id);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check(auth.uid()=id);
create policy "profiles_update_own" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=''
as $$ begin
  insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name','')) on conflict(id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path=''
as $$ begin new.updated_at=now(); return new; end; $$;
drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles for each row execute procedure public.set_updated_at();

insert into storage.buckets(id,name,public)
values('avatars','avatars',false)
on conflict(id) do nothing;
create policy "avatar_select_own" on storage.objects for select to authenticated
using(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "avatar_insert_own" on storage.objects for insert to authenticated
with check(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "avatar_update_own" on storage.objects for update to authenticated
using(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text)
with check(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "avatar_delete_own" on storage.objects for delete to authenticated
using(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
