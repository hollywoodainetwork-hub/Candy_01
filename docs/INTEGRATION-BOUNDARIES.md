# Hollywood Kingdom integration boundaries

**Status:** Architecture contract for Candy AI's participation in Hollywood Kingdom. This document does not claim that the Kingdom master application or any production integration has been deployed.

## 1. System boundaries

Hollywood Kingdom is the portfolio-level experience: one master dashboard and navigation layer for the owner's connected businesses and technology projects. It is not a reason to combine every application's source code, database, credentials, or release cycle.

Candy AI remains a standalone assistant product and a connected division. This repository owns Candy AI source and its API. It does not become the master repository for every Hollywood Kingdom division.

The following applications remain separately owned and deployable:

- Hollywood Kingdom master application and executive dashboard.
- Hollywood AI Income Network: services, lead intake, customer workflow, content packages, and revenue operations.
- Hollywood Fashion: catalog, product content, orders, and commerce integrations.
- Hollywood Music Studio: audio projects, production workflow, and distribution integrations.
- Hollywood Movie Studio: film, television, animation, post-production, and distribution workflow.
- Hollywood Teams: coordinated agent workflows for approved project work.
- Lynx and other future technology products.
- Candy AI: personal assistant, conversations, and user-controlled memories.
- Snapp Social: separate social/dating/store application and separate Supabase project.
- My Virtual SD: separate storage application and service boundary.

A portfolio dashboard may present status and links from these products, but must not silently merge their data stores or permissions.

## 2. Data and identity isolation

- Candy AI continues to use its existing Candy-only Supabase project and the existing `candie_conversations`, `candie_messages`, and `candie_memories` tables.
- Snapp Social continues to use its own Supabase project. Do not point Candy credentials, migrations, or storage policies at Social.
- The future Hollywood Kingdom master application must have its own backend/database boundary. It must not be created by repurposing Candy's Supabase project.
- Other products may keep independent backends when their data, permissions, scaling, or lifecycle differ.
- Do not copy production user records between projects as a shortcut to integration.
- Do not use one product's service-role/secret key from another product. Never place a service-role or secret key in browser/mobile code, public environment variables, Git, prompts, or client configuration.

Cross-product access is explicit and least-privilege. Prefer authenticated APIs or signed webhooks with narrowly scoped credentials. A user's session in one Supabase project is not automatically a valid session in another project. If a unified sign-in experience is introduced, implement and test a deliberate identity-broker/SSO flow rather than forwarding tokens between projects.

## 3. Integration contract

The Kingdom master layer may consume product capabilities through versioned, documented interfaces:

1. Read-only status/health endpoints for service availability and high-level operational status.
2. Authenticated API endpoints for user-authorized actions.
3. Signed webhooks for asynchronous events, with signature verification, replay protection, idempotency, and retry handling.
4. Explicit data contracts that define ownership, allowed fields, retention, and error behavior.

Each integration must document its owner, endpoint/event version, authentication method, required scopes, data classification, timeout/retry behavior, and tests. Do not expose raw database credentials or direct cross-project database access to the dashboard.

## 4. Candy API security rules

- Keep Supabase publishable/anon credentials in the client only where RLS is enabled and correctly scoped.
- Keep OpenAI credentials and any Supabase secret/service-role credential server-side only.
- Authenticate user API calls and enforce ownership through the caller's user-scoped Supabase client and RLS.
- Never trust user-editable profile metadata as an authorization source.
- Test cross-user access denial for conversations, messages, and memories.
- Keep CORS origins restricted to the actual deployed client domains.
- Do not treat a health endpoint or successful CI smoke test as proof that authenticated chat works.

## 5. Existing Candy database compatibility

The Candy project already has RLS-enabled tables named:

- `candie_conversations`
- `candie_messages`
- `candie_memories`

The recovered legacy archive also contains a migration that creates generic `conversations`, `messages`, and `memories` tables. That migration is not compatible with the existing Candy schema and must not be applied to the Candy project. Any future migration must be based on a fresh schema inspection, reviewed, tested away from production, and committed as a migration before release.

## 6. Privacy and asset handling

User-uploaded personal/reference photos and private assets are not public product content by default. Do not publish, promote, train on, place in product catalogs, or reuse them in generated designs without the owner's explicit approval for that specific use. Access should be private and limited to the purpose the owner approved.

## 7. Release gates

A product or integration may be called **Live** only after all applicable gates pass:

- Source is committed to its owning repository.
- Dependencies install from a committed lockfile and the production build succeeds.
- Required secrets are configured in the hosting provider's secret manager, not Git.
- Database migrations are reviewed and applied only to the intended project.
- RLS and authorization tests demonstrate cross-user isolation.
- Authenticated end-to-end tests cover the actual user journey.
- Production health, logs, CORS, redirect URLs, and failure behavior are checked.
- The deployed URL is opened and verified.

A green GitHub Actions run that only checks syntax and a health endpoint is a useful CI signal, not a production deployment or a full end-to-end test.

## 8. Current repository scope

This repository is the Candy AI codebase. Its role in Hollywood Kingdom is to expose a secure, documented Candy capability surface when a production deployment exists. The Kingdom master app should be built and released in its own repository and backend boundary.

**Non-goals for this repository:** hosting the Kingdom master dashboard, owning Fashion/Music/Movie/Teams databases, storing Social data, or acting as a shared credential vault.
