# TanStack Full-Stack Playground

A full-stack learning and experimentation project built with TanStack Start, React, TypeScript, Supabase Auth, PostgreSQL, Drizzle ORM, Material UI, and Turborepo.

The project is organized as a pnpm monorepo with reusable packages for design tokens, UI components, and shared configuration.

## Features

- TanStack Start and file-based routing
- TanStack Query for server-state management
- TanStack Form and Zod validation
- Supabase authentication
- Protected routes and authenticated server functions
- PostgreSQL database with Drizzle ORM
- Task management with user ownership
- Shared Material UI design system
- Vitest unit and component testing
- Cypress end-to-end testing
- Turborepo workspace orchestration

## Architecture

```mermaid
graph TD
  web["apps/web<br/>TanStack Start application"]
  ui["packages/ui<br/>MUI theme and components"]
  tokens["packages/design-tokens<br/>Shared design values"]
  config["packages/config<br/>TypeScript configuration"]
  db["database<br/>Drizzle and PostgreSQL"]
  supabase["Supabase Auth"]
  tests["test<br/>Integration and Cypress tests"]

  web --> ui
  web --> tokens
  ui --> tokens
  web --> db
  web --> supabase
  web -.-> config
  ui -.-> config
  tokens -.-> config
  db -.-> config
  tests -.-> web
```

## Repository structure

```text
apps/
  web/
    src/
      features/
        auth/
        tasks/
      routes/
      lib/
      test/
packages/
  config/
  design-tokens/
  ui/
database/
  src/
    schema/
  drizzle/
  drizzle.config.ts
test/
  integration/
  e2e/
    cypress/
  coverage/
docs/
```

## Workspaces

| Directory | Package | Responsibility |
|---|---|---|
| `apps/web` | `@playground/web` | Main web application |
| `packages/design-tokens` | `@playground/design-tokens` | Shared design values |
| `packages/ui` | `@playground/ui` | MUI theme and reusable components |
| `packages/config` | `@playground/config` | Shared TypeScript configuration |
| `database` | `@playground/database` | PostgreSQL and Drizzle ORM |

## Technology stack

| Area | Technology |
|---|---|
| Monorepo | Turborepo |
| Package manager | pnpm |
| Frontend | React 19 |
| Full-stack framework | TanStack Start |
| Routing | TanStack Router |
| Server state | TanStack Query |
| Forms | TanStack Form |
| Validation | Zod |
| UI | Material UI |
| Authentication | Supabase Auth |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Unit/component tests | Vitest and React Testing Library |
| E2E tests | Cypress |
| Language | TypeScript |

## Getting started

### Requirements

- Node.js 22.12 or newer
- pnpm 12.9.0

### Install dependencies

```powershell
pnpm install
```

### Configure environment variables

The web application requires:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Database operations require:

```dotenv
DATABASE_URL=
```

Configure the variables in the appropriate local or deployment environment. For Drizzle Kit commands, the database workspace can load `database/.env`.

See `.env.example` and [Environment and development workflow](docs/development-workflow.md).

Never commit secrets or expose private database credentials to browser code.

### Start the application

```powershell
pnpm dev
```

Open:

http://localhost:8080

## Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start development |
| `pnpm build` | Build the application |
| `pnpm lint` | Run workspace lint checks |
| `pnpm typecheck` | Run workspace TypeScript checks |
| `pnpm test` | Run the complete test pipeline |
| `pnpm test:unit` | Run unit and component tests |
| `pnpm test:integration` | Run integration tests |
| `pnpm test:e2e` | Start the app and run Cypress |
| `pnpm test:coverage` | Run Vitest coverage |
| `pnpm format` | Format the repository |
| `pnpm clean` | Clean generated build output |

## Testing

The test pipeline runs:

1. Vitest unit and component tests
2. Vitest integration-test configuration
3. Cypress end-to-end tests

Integration tests are currently reserved for future isolated test infrastructure. The integration command permits an empty test directory.

Cypress tests and coverage configuration are located in `test/e2e/cypress`.

See [Testing documentation](docs/testing.md).

## Database

The database workspace contains the Drizzle schema, connection client, and migration configuration.

Common commands:

```powershell
pnpm --filter @playground/database db:generate
pnpm --filter @playground/database db:migrate
pnpm --filter @playground/database db:studio
pnpm --filter @playground/database db:seed
```

Review migrations and verify the target database before applying changes.

See [Database documentation](docs/database.md).

## Shared design system

The design system has two shared layers:

1. `@playground/design-tokens` contains framework-independent values.
2. `@playground/ui` contains the MUI theme, provider, and reusable components.

The application showcases the design system at `/design-system`.

Use existing tokens and components rather than introducing separate palettes or themes.

## Detailed documentation

| Document | Description |
|---|---|
| [Architecture](docs/architecture.md) | Monorepo structure and application architecture |
| [Database](docs/database.md) | PostgreSQL, Drizzle, schema, and migrations |
| [Authentication](docs/authentication.md) | Supabase Auth and protected routes |
| [Server Functions](docs/server-functions.md) | Validation, authentication, ownership, and task operations |
| [Testing](docs/testing.md) | Vitest, integration testing, Cypress, and coverage |
| [Development Workflow](docs/development-workflow.md) | Installation, environment, commands, and Git workflow |

## Working with Lovable

This repository is connected to Lovable.

The project retains its Lovable-compatible workspace configuration and build output workflow.

- `pnpm-lock.yaml` is the primary local development lockfile.
- `bun.lock` supports the Lovable preview workflow.
- Keep root workspace declarations and `pnpm-workspace.yaml` consistent.
- Preserve the root build output expected by the publishing workflow.
- Avoid rewriting published Git history.

See `AGENTS.md` for project-specific agent and Lovable instructions.

## License

This repository is a learning and development playground.
