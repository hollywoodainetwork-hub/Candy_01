# Candy-AI backend integration status

## Connected source and checks
- Express backend source is committed under `candy-ai/server/`.
- Backend database requests use the signed-in user's Supabase access token and the existing Candy-only `candie_*` tables.
- GitHub Actions runs the Hollywood research-agent batch, installs the backend dependencies, checks backend syntax, starts the API with CI-only placeholder OpenAI credentials, and verifies `GET /api/health`.
- CI uses the Candy-AI Default project's URL and public publishable key only. It does not use a service-role key, call OpenAI, or access user records.

## Not yet live
- No public Candy-AI API deployment has been created.
- The production OpenAI API key and enabled model ID still need to be entered into the hosting provider's secret settings.
- Authenticated end-to-end chat and cross-user isolation tests still need a real test account.
- No database schema changes or migrations were applied.
- The separate Snapp Social app and Supabase project remain untouched.
