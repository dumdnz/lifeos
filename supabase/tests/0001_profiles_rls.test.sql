begin;
create extension if not exists pgtap with schema extensions;
insert into auth.users(id,aud,role,email,encrypted_password,email_confirmed_at,created_at,updated_at)
values
('10000000-0000-4000-8000-000000000001','authenticated','authenticated','rls-a@example.test','',now(),now(),now()),
('20000000-0000-4000-8000-000000000002','authenticated','authenticated','rls-b@example.test','',now(),now(),now())
on conflict(id) do nothing;
insert into public.profiles(id,full_name)
values('10000000-0000-4000-8000-000000000001','RLS User A'),
('20000000-0000-4000-8000-000000000002','RLS User B') on conflict(id) do nothing;
select plan(2);
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select is((select count(*)::integer from public.profiles where id='10000000-0000-4000-8000-000000000001'),1,'user A can read own profile');
select set_config('request.jwt.claim.sub','20000000-0000-4000-8000-000000000002',true);
select is((select count(*)::integer from public.profiles where id='10000000-0000-4000-8000-000000000001'),0,'user B cannot read user A profile');
reset role;
select * from finish();
rollback;
