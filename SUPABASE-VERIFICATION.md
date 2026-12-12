# Candy-AI Supabase verification — 2026-12-12

Read-only inspection was performed against Supabase project ID `yfdvpcbsbvujbiejrieq`, the project previously designated for Candy-AI (the user's Default project). No schema, data, settings, or secrets were changed.

## Existing public tables

| Table | RLS | Key fields confirmed |
| --- | --- | --- |
| `candie_conversations` | Enabled | `id` UUID, `user_id`, `title`, `created_at`, `updated_at` |
| `candie_messages` | Enabled | `id` UUID, `conversation_id`, `user_id`, `role`, `content`, `metadata`, `created_at` |
| `candie_memories` | Enabled | `id` UUID, `user_id`, `memory_type`, `content`, `importance`, `source_conversation_id`, timestamps |

All three tables have authenticated-user ownership policies. The messages table also has a composite foreign key linking `(conversation_id, user_id)` to the conversation owner, so a message cannot point at another user's conversation.

## Project health

- Supabase project status: `ACTIVE_HEALTHY`.
- Security, performance, and health advisor coverage: complete.
- No security or health findings were returned.
- Six unused indexes were reported as informational. No index was removed.
- No Supabase Edge Functions are currently deployed in this project.

## Migration safety

The archive's SQL migration creates generic `conversations`, `messages`, and `memories` tables. It does **not** match the existing `candie_*` schema. Do not run it. No migration was applied during this inspection.

## Required next checks before launch

1. Review the Candy-AI backend against the exact existing column types and foreign keys.
2. Run authenticated API integration tests and cross-user isolation tests.
3. Configure hosting environment variables in the hosting provider's secure settings.
4. Deploy and test the live app before marking it published.

This is a read-only verification record, not a deployment or security certification.
