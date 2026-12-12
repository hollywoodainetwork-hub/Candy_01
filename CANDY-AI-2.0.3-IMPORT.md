# Candy-AI 2.0.3 source import

The original `Candy-AI-2.0.3-supabase-aligned.zip` package is preserved in this repository as a source archive.

## Important database compatibility warning

The archive includes a legacy SQL migration at `candy-ai/supabase/migrations/202612100001_candy_ai_core.sql`. **Do not run it** against the Candy-AI Default Supabase project. It creates generic `conversations`, `messages`, and `memories` tables, while the verified project already uses `candie_conversations`, `candie_messages`, and `candie_memories`. No migration was applied.

The package's backend has been written to query the existing `candie_*` tables. This archive import does not deploy the application or configure secrets.

## Required before deployment

- Extract the archive and review its source.
- Configure frontend Supabase URL and publishable/anon key.
- Configure server-side Supabase URL, anon key, OpenAI API key, and an enabled OpenAI model ID in the hosting provider's secret environment settings.
- Never commit `.env`, OpenAI keys, or Supabase service-role/secret keys.
- Run dependency installation, `npm run check`, `npm run build`, and authenticated integration tests.
- Configure production CORS origins and Supabase Auth redirect URLs.
- Verify signup, login, chat, conversation/memory CRUD, and cross-user isolation before calling it live.

Snapp Social and its Supabase project are separate and must remain untouched.
