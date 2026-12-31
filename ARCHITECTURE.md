# Architecture

## Boundaries

- `app/`: routes, layouts, and thin page composition.
- `components/`: reusable UI, layout, and chart components.
- `modules/<domain>/`: isolated domain rules; each module owns `service.ts`, `schema.ts`, and `types.ts`.
- `services/`: cross-domain services such as AI, analytics, and automation.
- `lib/`: infrastructure clients, validation, and permissions.
- `supabase/migrations/`: versioned database migrations.
- `types/`: global database types.

A module must not query another module's tables. Cross-domain access uses the public service API of the owning module.

## Security

- Browser and server Supabase clients are separate.
- Middleware refreshes the session on matched requests.
- Server actions derive identity from `auth.getUser()`; client-supplied user IDs are not accepted.
- Personal tables enforce ownership with RLS.
- Service-role credentials are never exposed to browser code.
- User-provided content is data, never trusted instructions.
