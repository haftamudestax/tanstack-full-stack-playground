# Architecture

## Overview

TanStack Full-Stack Playground is a pnpm and Turborepo monorepo built to explore full-stack React development.

The application uses TanStack Start and Router, React, Material UI, Supabase Auth, PostgreSQL, and Drizzle ORM.

## Repository structure

```text
apps/
  web/                       # TanStack Start application
    src/
      features/
        auth/                # Authentication logic
        tasks/               # Task functionality
      routes/                # File-based routes
      lib/
        supabase/            # Supabase browser/server clients
      test/                  # Vitest setup
packages/
  config/                    # Shared TypeScript configuration
  design-tokens/             # Framework-independent design tokens
  ui/                        # Shared MUI theme and components
database/
  src/
    schema/                  # Drizzle database schemas
    client.ts                # PostgreSQL connection
  drizzle/                   # Generated migrations
  drizzle.config.ts
test/
  integration/               # Integration test location
  e2e/
    cypress/                 # Cypress configuration and tests
  coverage/
    vitest/
    cypress/
```

## Workspaces

| Workspace | Responsibility |
|---|---|
| `apps/web` | Main TanStack Start application |
| `packages/design-tokens` | Shared design values |
| `packages/ui` | MUI theme and reusable UI components |
| `packages/config` | Shared TypeScript configuration |
| `database` | PostgreSQL and Drizzle ORM |

## Dependency boundaries

- Design tokens do not depend on React or MUI.
- The UI package consumes design tokens.
- The web application consumes the UI, design tokens, and database packages.
- Database access belongs in server-side code.
- Internal workspace dependencies use `workspace:*`.

## Application architecture

The web application uses:

- TanStack Start for the full-stack application.
- TanStack Router for file-based routing.
- TanStack Query for server-state management.
- TanStack Form for form management.
- Zod for validation.
- Material UI through the shared UI package.
- Supabase Auth for user authentication.
- Drizzle ORM for PostgreSQL access.

## Design system

The design system is maintained in:

- `packages/design-tokens`
- `packages/ui`

Use existing tokens and reusable components instead of introducing separate application-level design systems.

## Build orchestration

Turborepo coordinates workspace tasks using `turbo.json`.

The root package scripts provide the main development, build, lint, typecheck, and testing commands.
