# Candy-AI backend source

This directory contains the Express API source for Candy-AI 2.0.1.

## Local setup

Copy `.env.example` to `.env`, fill in the server-only OpenAI API key and the Candy-AI Default Supabase URL/publishable key, then run:

```bash
npm install
npm run check
npm start
```

The API uses the caller's Supabase access token for database requests. Row Level Security remains the authorization boundary; never replace the publishable key with a service-role key.

## Existing database

The API targets the existing `candie_conversations`, `candie_messages`, and `candie_memories` tables in the Candy-AI Default project. No migration is required for this backend copy. Do not run the legacy generic-table migration from the preserved archive.

## Current limitations

This is the backend source, not a public deployment. OpenAI calls require a valid API key and model ID configured in the host's secret settings. Authenticated end-to-end tests still need a real test account/session; CI only starts the API and checks its health endpoint.

## ChatGPT connector setup

After deployment, import `https://YOUR-CANDY-DOMAIN/openapi.json` when creating a ChatGPT app or Actions-style connector.

- Use HTTP Bearer authentication.
- Send the caller's signed-in Supabase access token as `Authorization: Bearer <token>`.
- Keep access tokens out of prompts and never configure a Supabase service-role key.
- The API returns only data authorized for that token through Supabase Row Level Security.
- Repository and source changes remain controlled through the GitHub repository workflow; ChatGPT should receive API actions for app use, not credentials or deployment secrets.
