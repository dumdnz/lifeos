# Runbook

## Local development

1. Install Node.js 20.9+ and npm.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the Supabase project.
4. Run `npm install`.
5. Run `npm run dev`.

## Validation

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`

Supabase-dependent flows cannot be validated until a real Supabase project and credentials are configured.
