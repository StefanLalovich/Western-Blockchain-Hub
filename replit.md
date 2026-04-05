# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Western Blockchain Club website (`artifacts/western-blockchain`)
- Frontend-only React + Vite app at `/`
- Western University purple/gold branding
- Sections: Hero, Stats, About, Events, Partners, Team, CTA, Footer
- **Join Us modal**: collects membership applications (name, email, program, year, why join, Discord)
- **Admin page**: `/admin` — view all membership applications
- Connects to the API server for form submissions

### API Server (`artifacts/api-server`)
- Express 5 API server at `/api`
- Routes:
  - `GET /api/healthz` — health check
  - `POST /api/members/apply` — submit a membership application
  - `GET /api/members/applications` — list all applications (admin use)

## Database

- PostgreSQL + Drizzle ORM
- Tables:
  - `applications` — membership applications (id, fullName, email, program, yearOfStudy, whyJoin, discordHandle, createdAt)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
