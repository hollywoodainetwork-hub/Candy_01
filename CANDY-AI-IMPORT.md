# Candy-AI 2.0.3 source import — staging branch

This branch is reserved for importing the preserved source package:
`Candy-AI-2.0.3-supabase-aligned.zip`.

## Verified package contents
- React/Vite frontend: `src/App.jsx`, `src/main.jsx`, `src/style.css`
- Supabase browser client: `src/supabase.js`
- Express backend: `server/index.js`, `server/db.js`
- Vite config, package manifest, environment template, and docs

## Important fixes required during import
1. The archive's package manifest reports version 2.0.1; align it to 2.0.3.
2. The backend health endpoint reports version 2.0.1; align it to 2.0.3.
3. Do not import or execute `supabase/migrations/202612100001_candy_ai_core.sql`. It creates generic tables and does not match the verified existing `candie_conversations`, `candie_messages`, and `candie_memories` schema.
4. Keep all secrets out of Git. Use the server-side OpenAI key and the Supabase anon/publishable key with RLS.
5. Preserve the original archive unchanged.

## Current staging state
The branch was created from `main`. The actual source archive has not yet been expanded into Git-tracked source files. GitHub's connected write actions can create text files but do not provide a binary ZIP upload or repository push from the mounted archive in this workflow. This marker is not a claim that the application has been imported, built, or deployed.

## Next required operation
Upload/extract the preserved ZIP into this branch using GitHub Codespaces or a local Git client, then apply the version and migration-safety fixes above. Run `npm run check`, install dependencies, run `npm run build`, and complete authenticated integration tests before merging or deploying.
