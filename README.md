# Candy AI 2.0.3

Candy AI is a standalone, mobile-friendly personal AI assistant built with React/Vite, Express, Supabase Auth/Postgres, and the OpenAI Responses API. It is a connected division of Hollywood Kingdom, not the portfolio's master application.

## Repository layout

- `candy-ai/`: frontend and Express API source.
- `candy-ai/openapi.json`: ChatGPT-compatible API specification.
- `candy-ai/server/`: authenticated backend routes.
- `workflows/`: research-agent workflow source and checks.
- `Candy-AI-2.0.3-supabase-aligned.zip`: preserved source archive.

The expanded Candy source is already present under `candy-ai/`; the archive is retained as a reference copy.

## Project boundaries

- Candy AI uses its designated Candy-only Supabase project and existing `candie_conversations`, `candie_messages`, and `candie_memories` tables.
- Snapp Social uses a separate Supabase project. Do not connect Candy to Social or run Candy migrations there.
- Hollywood Kingdom master application must have its own repository and backend/database boundary. This repository is not the Kingdom master app.
- Other Hollywood Kingdom divisions integrate through authenticated APIs and signed webhooks, not shared database credentials.

See [Hollywood Kingdom integration boundaries](docs/INTEGRATION-BOUNDARIES.md).

## Stack

- React 18 + Vite
- Express API
- Supabase Auth and user-scoped database access with RLS
- OpenAI Responses API; API key held only on the server

## Environment variables

Server:
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (a model enabled for the API account)
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` (publishable/anon key only; never a service-role key)
- `CLIENT_ORIGINS`
- `PORT` (optional; defaults to 3001)

Frontend:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never commit API keys, Supabase secrets, service-role keys, or a real `.env` file.

## Checks and deployment status

The repository's GitHub Actions workflow has successfully run syntax checks and an API health smoke test. That does not establish that production hosting exists or that authenticated chat, Supabase persistence, and cross-user isolation work end to end.

Before launch:
1. Install dependencies and run `npm run check` and `npm run build`.
2. Confirm the Candy-only Supabase project and existing `candie_*` schema.
3. Configure server secrets in the hosting provider.
4. Set exact production CORS origins and Supabase Auth redirect URLs.
5. Test signup, sign-in, chat, conversation CRUD, memory CRUD, and cross-user isolation with real test accounts.
6. Verify the deployed `/api/health`, OpenAPI routes, and authenticated chat before announcing launch.

## Database migration warning

Do not apply the legacy generic-table migration bundled in earlier packages. It creates `conversations`, `messages`, and `memories`, which do not match the existing Candy `candie_*` schema. No production migration should be run without a fresh schema inspection and review.

No production deployment, live OpenAI request, or authenticated end-to-end test is claimed by this README.
