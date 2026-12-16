# Candy AI 2.0.3

A mobile-friendly personal AI assistant built with React/Vite, Express, Supabase Auth/Postgres, and the OpenAI Responses API.

## Source package
The current working source package is preserved in the ChatGPT Library as **Candy-AI-2.0.3-supabase-aligned.zip**. It is not yet committed as expanded source files in this repository. Do not treat this repository as deployable until the source package has been imported and verified.

## Important project separation
- Candy-AI uses the Supabase project named **Default**.
- Snapp Social uses a separate Supabase project. Do not connect this app to Social or run Candy migrations there.
- The current app is aligned to the existing `candie_conversations`, `candie_messages`, and `candie_memories` tables. Do not run the legacy generic-table migration bundled in earlier packages.

## Stack
- React 18 + Vite
- Express API
- Supabase Auth and user-scoped database access with RLS
- OpenAI API key held only on the server

## Required environment variables

Server:
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (must be a model enabled for the API account)
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `CLIENT_ORIGINS`
- `PORT` (optional; defaults to 3001)

Frontend:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never commit API keys, Supabase secrets, service-role keys, or a real `.env` file. The browser must use only the Supabase publishable/anon key with RLS enabled.

## Before launch
1. Import the preserved source package into this repository.
2. Verify package scripts and run `npm run check` and `npm run build`.
3. Confirm the Candy-only Default Supabase project and existing `candie_*` schema.
4. Configure environment variables in the hosting provider.
5. Set exact production CORS origins and Supabase Auth redirect URLs.
6. Test signup, sign-in, chat, conversation CRUD, memory CRUD, and cross-user isolation.
7. Verify the deployed `/api/health` endpoint and authenticated chat before announcing launch.

## Current status
Repository setup and project documentation are in progress. No production deployment, live OpenAI request, or live Supabase mutation is claimed by this commit.make possible for chatgpt to make changes 
