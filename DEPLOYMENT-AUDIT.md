# Deployment audit — 2026-12-12

## Verified source assets

- Candy-AI 2.0.3 archive recovered from the owner's Library: `Candy-AI-2.0.3-supabase-aligned.zip`.
- Snapp Social archive recovered: `Snapp-Social-Full-Project(2).zip`.
- My Virtual SD archives recovered: `my-virtual-sd-next15.zip` and `my-virtual-sd-cloud-server.zip`.
- Autobiography publishing assets recovered separately: editable DOCX, interior PDF, cover image, and Payhip listing bundle.

These archives remain in the owner's Library. They have not yet been imported into this repository.

## Candy-AI checks

- `npm run check`: passed (Node syntax checks for `server/index.js` and `server/db.js`).
- `npm install`: did not complete in the available execution window.
- `npm run build`: not run because dependencies were not installed.
- No live API, Supabase, or production hosting tests were run.

## Critical schema warning

The backend source queries the existing Candy-only `candie_conversations`, `candie_messages`, and `candie_memories` tables. The SQL migration included in the recovered ZIP instead creates generic `conversations`, `messages`, and `memories` tables. **Do not apply that migration to the Candy-AI Default Supabase project.** It is not aligned with the existing schema and would create an unwanted duplicate schema. A reviewed migration targeting the existing `candie_*` tables must be authored only after inspecting the live schema.

## Project boundaries

- Candy-AI belongs to the Supabase project named **Default**.
- Snapp Social remains on its separate Supabase project.
- Never reuse one project's database credentials, tables, or migrations for the other.

## Remaining launch blockers

1. Import the full Candy-AI source into this repository, preserving the original archive.
2. Resolve the migration/schema mismatch and review RLS against the actual Candy schema.
3. Install dependencies and run a production build.
4. Configure production secrets in hosting provider settings (never in Git).
5. Deploy frontend/backend and test signup, chat, persistence, and cross-user isolation.
6. Verify the live health endpoint and actual user flow before marking the product Live.

## Portfolio status

This repository is the only repository currently visible to the connected GitHub account. No Snapp Social or My Virtual SD repository was visible through that connection. The referenced `cvad103-rgb/my-virtual-sd` repository returned 404. No Render or Vercel deployment account was connected in this execution path.

No production deployment is claimed by this audit.
