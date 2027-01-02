# Development Workflow

## Requirements

- Node.js 22.12 or newer
- pnpm 12.9.0
- Git

The package manager version is declared in the root `package.json`.

## Installation

Clone the repository and install dependencies:

```powershell
pnpm install
```

## Environment setup

Configure the Supabase environment variables for the web application:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Configure `DATABASE_URL` for server-side application execution and database commands.

For local Drizzle Kit commands, `database/.env` can provide `DATABASE_URL`, because the Drizzle configuration loads `dotenv/config`.

Never commit real environment files or secrets.

See `.env.example` for the variable names.

## Start development

```powershell
pnpm dev
```

The local application is served at:

`http://localhost:8080`

## Quality checks

Run:

```powershell
pnpm lint
pnpm typecheck
pnpm test
```

Build the application:

```powershell
pnpm build
```

## Formatting

Format the repository with:

```powershell
pnpm format
```

## Git workflow

The intended branch structure is:

```text
main
  |
development
  |
feature branches
```

Feature branches are used for isolated implementation work.

The user reviews feature work before it is integrated into development.

Do not force-push, rewrite published history, or merge branches without reviewing the intended changes.

## Workspace conventions

- Use pnpm for package management.
- Use `workspace:*` for internal package dependencies.
- Import shared packages by package name.
- Keep shared UI and tokens in their respective packages.
- Keep application features inside `apps/web`.
- Keep database schema and connection code in `database`.

## Lovable compatibility

The repository also supports Lovable's preview workflow.

The root workspace configuration and Bun lockfile are maintained for compatibility.

Use pnpm as the normal local development package manager.

Avoid changing Lovable-managed configuration without understanding its effect on the connected project.
