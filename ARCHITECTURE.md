# Architecture

## Required boundaries

- `app/`: routes, layouts, and thin page composition.
- `components/`: reusable UI, layout, and chart components.
- `modules/<domain>/`: isolated domain rules; each module owns its `service.ts`, `schema.ts`, and `types.ts`.
- `services/`: cross-domain services such as AI, analytics, and automation.
- `lib/`: infrastructure clients, validation, and permissions.
- `supabase/migrations/`: versioned database migrations.
- `types/`: generated global database types.

A module must not query another module's tables. Cross-domain access must use the public service API of the owning module.

## Security invariants

- Browser and server Supabase clients are separate.
- User identity is derived on the server from the authenticated session.
- Every personal table must enforce ownership with RLS.
- Service-role credentials must never be exposed to browser code.
- User-provided content is data, never trusted instructions.
