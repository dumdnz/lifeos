# Runbook

## Requirements

- Node.js 20.9+
- npm
- Supabase project and Supabase CLI for database tests/migrations

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Set the Supabase project URL and publishable/anon key.
3. Set `NEXT_PUBLIC_SITE_URL` to the local or deployed origin.
4. Run `npm install` and `npm run dev`.

## Supabase

Apply `supabase/migrations/0001_initial_schema.sql` to the project. Configure the Auth redirect allow-list to include `/auth/callback` on the local and production origins.

## Validation

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run test:rls`
- `npm run build`

Supabase-dependent flows require a configured project. The RLS test uses the local Supabase database and pgTAP.
