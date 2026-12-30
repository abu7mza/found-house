# FoundHouse Skills & MCPs

## Learning Focus
- **Learn deeply:** Docker, Azure deployment (manual setup, no Azure MCP).
- **Revise:** NestJS, Next.js App Router.

## Project Skills (from `~/skill-library`)
Load a skill only when working on its layer.

- `nestjs-expert` (`~/skill-library/skills/nestjs-expert`) — NestJS modules, guards, DTOs, DI, and testing.
- `prisma-expert` (`~/skill-library/skills/prisma-expert`) — Prisma schema, migrations, transactions, and query optimization.
- `postgres-best-practices` (`~/skill-library/skills/postgres-best-practices`) — Indexing (`pg_trgm`, composite), constraints, and query plans.
- `nextjs-app-router-patterns` (`~/skill-library/skills/nextjs-app-router-patterns`) — Next.js App Router, Server vs Client Components, and routing.
- `tanstack-query-expert` (`~/skill-library/skills/tanstack-query-expert`) — React Query caching, mutations, and `useInfiniteQuery`.
- `shadcn` (`~/skill-library/skills/shadcn`) — shadcn/ui components and Tailwind composition.
- `frontend-design` (`~/skill-library/skills/frontend-design`) — Modern UI design direction, visual hierarchy, and accessible frontend implementation.
- `zod-validation-expert` (`~/skill-library/skills/zod-validation-expert`) — Shared validation schemas in `packages/shared`.
- `file-uploads` (`~/skill-library/skills/file-uploads`) — Multipart upload handling, validation, and cloud blob storage patterns.
- `docker-compose` (`~/skill-library/skills/docker-compose`) — Multi-container local setup for PostgreSQL and Azurite.
- `github-actions` (`~/skill-library/skills/github-actions`) — CI workflows for lint, typecheck, test, and build.

## Global Skills Already Active
- `context7` — Check up-to-date library docs before coding.
- `test-driven` — Write and run tests in every phase.
- `code-review` — Review changes before committing.
- `security-auditor` — Check auth, uploads, and DTO boundaries for leaks.

## MCP Servers
- `context7` — Connected. Live docs lookup.
- `github` — Connected. Branches, PRs, issues, CI runs.
- `playwright` — Add via `@playwright/mcp@latest` in `mcp_config.json` before Phase 5 for live browser userflow testing and UX iteration.
- `foundhouse-postgres` — Optional local-only MCP via `@modelcontextprotocol/server-postgres` pointing at local Docker Postgres.
- **Azure** — Intentionally excluded; configure manually via Azure Portal and Azure CLI.
