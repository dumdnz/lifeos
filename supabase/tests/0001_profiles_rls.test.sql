begin;
create extension if not exists pgtap with schema extensions;

insert into auth.users(id,aud,role,email,encrypted_password,email_confirmed_at,created_at,updated_at)
values
('10000000-0000-4000-8000-000000000001','authenticated','authenticated','rls-a@example.test','',now(),now(),now()),
('20000000-0000-4000-8000-000000000002','authenticated','authenticated','rls-b@example.test','',now(),now(),now())
on conflict(id) do nothing;

insert into public.profiles(id,full_name)
values
('10000000-0000-4000-8000-000000000001','RLS User A'),
('20000000-0000-4000-8000-000000000002','RLS User B')
on conflict(id) do nothing;

insert into storage.objects(bucket_id,name)
values('avatars','10000000-0000-4000-8000-000000000001/avatar.png')
on conflict do nothing;

select plan(8);

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select is(
  (select count(*)::integer from public.profiles where id='10000000-0000-4000-8000-000000000001'),
  1,
  'user A can read own profile'
);

select set_config('request.jwt.claim.sub','20000000-0000-4000-8000-000000000002',true);
select is(
  (select count(*)::integer from public.profiles where id='10000000-0000-4000-8000-000000000001'),
  0,
  'user B cannot read user A profile'
);
select is(
  (with changed as (
    update public.profiles set full_name='Modified by B'
    where id='10000000-0000-4000-8000-000000000001'
    returning 1
  ) select count(*)::integer from changed),
  0,
  'user B cannot update user A profile'
);
select throws_ok(
  $$insert into public.profiles(id,full_name)
    values('10000000-0000-4000-8000-000000000001','Inserted by B')$$,
  '42501',
  'new row violates row-level security policy for table "profiles"',
  'user B cannot insert a profile for user A'
);
select is(
  (select count(*)::integer from storage.objects
   where bucket_id='avatars' and name='10000000-0000-4000-8000-000000000001/avatar.png'),
  0,
  'user B cannot read user A avatar'
);
select throws_ok(
  $$insert into storage.objects(bucket_id,name)
    values('avatars','10000000-0000-4000-8000-000000000001/forbidden.png')$$,
  '42501',
  'new row violates row-level security policy for table "objects"',
  'user B cannot upload into user A avatar folder'
);
select is(
  (with changed as (
    update storage.objects set metadata='{"attempt":"by-b"}'::jsonb
    where bucket_id='avatars' and name='10000000-0000-4000-8000-000000000001/avatar.png'
    returning 1
  ) select count(*)::integer from changed),
  0,
  'user B cannot update user A avatar'
);
select is(
  (with removed as (
    delete from storage.objects
    where bucket_id='avatars' and name='10000000-0000-4000-8000-000000000001/avatar.png'
    returning 1
  ) select count(*)::integer from removed),
  0,
  'user B cannot delete user A avatar'
);

reset role;
select * from finish();
rollback;
