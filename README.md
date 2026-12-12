# Candy AI 2.0.3

A mobile-friendly personal AI assistant built with React/Vite, Express, Supabase Auth/Postgres, and the OpenAI Responses API.

## Deployment layout

- **Frontend:** Vercel static site, built from the repository root into `dist`.
- **Backend:** Render Node web service, configured by `render.yaml`.
- **Database/auth:** Candy-AI's Supabase project named **Default** only.
- **AI:** OpenAI API key stored only as a Render server environment variable.

The Render blueprint is set to `autoDeploy: false` so connecting the repository does not silently publish changes. The Vercel rewrite sends `/api/*` requests to the Render backend.

## Required environment variables

### Render backend (server-only)
- `OPENAI_API_KEY` — secret; never commit it.
- `OPENAI_MODEL` — a model ID enabled for the OpenAI API account.
- `SUPABASE_URL` — URL for the Candy-AI **Default** project.
- `SUPABASE_ANON_KEY` — publishable/anon key only; never use a service-role key.
- `CLIENT_ORIGINS` — exact Vercel production origin, e.g. `https://your-app.vercel.app`.
- `PORT` — supplied by Render automatically.

### Vercel frontend
- `VITE_SUPABASE_URL` — same Candy-AI **Default** project URL.
- `VITE_SUPABASE_ANON_KEY` — same publishable/anon key. This is public by design; RLS must protect all rows.

## Launch sequence

1. Create the Render web service from this repository and branch `import/candy-ai-2.0.3`, using the blueprint in `render.yaml`.
2. Enter the four Render environment values above. Set `CLIENT_ORIGINS` after the Vercel URL is known.
3. Create the Vercel project from the same repository and branch. Vercel uses `vercel.json` to build `dist` and proxy `/api/*` to the Render service.
4. Add the two `VITE_*` environment variables in Vercel and deploy a Preview first.
5. Set the exact Vercel origin in Render's `CLIENT_ORIGINS`, then test sign-up, sign-in, chat, conversation CRUD, saved-memory CRUD, and cross-user isolation.
6. Add the Vercel site's URL to Supabase Auth's allowed redirect URLs. Confirm the Supabase project is **Default** before saving.
7. Only promote to production after all checks pass.

## Data safety

- The app uses the existing `candie_conversations`, `candie_messages`, and `candie_memories` tables with user-scoped RLS.
- Do **not** run the legacy generic-table migration from earlier packages.
- Do not use a Supabase service-role key in the browser or server for normal user requests.
- Do not connect or modify Snapp Social's Supabase project.
- No live database migration is part of deployment.

## Validation

GitHub Actions runs `npm run check` and `npm run build` on the import branch. A successful build proves the source compiles; it does not prove the hosting environment, API credentials, Supabase redirects, or live app are configured.
