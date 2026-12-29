# TanStack Full-Stack Playground

A Turborepo + pnpm monorepo for learning and testing the TanStack full-stack tools.

So far it has the monorepo foundation and a [shared design system](#shared-design-system). There is no
authentication, database connection or task management yet.

## Architecture

```mermaid
graph TD
  web["apps/web<br/>@playground/web<br/>TanStack Start, Router, Query"]
  ui["packages/ui<br/>@playground/ui<br/>MUI theme and components"]
  tokens["packages/design-tokens<br/>@playground/design-tokens<br/>framework-independent values"]
  config["packages/config<br/>@playground/config<br/>shared TypeScript settings"]
  db["database<br/>@playground/database<br/>reserved for Supabase + Drizzle"]

  web --> ui
  web --> tokens
  ui --> tokens
  web -. tsconfig .-> config
  ui -. tsconfig .-> config
  tokens -. tsconfig .-> config
  db -. tsconfig .-> config
```

## Workspaces

| Directory                | Package                     | Responsibility                                         |
| ------------------------ | --------------------------- | ------------------------------------------------------ |
| `apps/web`               | `@playground/web`           | The application: routes, router, QueryClient, styles   |
| `packages/design-tokens` | `@playground/design-tokens` | Colors, type, spacing, radius, shadows, layout, layers |
| `packages/ui`            | `@playground/ui`            | MUI theme, theme provider and reusable components      |
| `packages/config`        | `@playground/config`        | `base`, `react` and `library` TypeScript configs       |
| `database`               | `@playground/database`      | Placeholder entry point for the future data layer      |

## How packages depend on each other

Internal dependencies use `workspace:*` and are imported by package name, never by relative path.

- `design-tokens` imports nothing: no React, no MUI.
- `ui` builds its theme from `design-tokens`. React is a peer dependency supplied by the app.
- `web` uses `ui` for the theme and components, and `design-tokens` to display raw values.
- `database` is not imported by anything yet. It must only ever be imported by server code.

The shared packages export TypeScript source, so they have no build step of their own: Vite compiles
them as part of the application build.

## Shared Design System

One place for how the apps look and behave, in three layers:

1. [`@playground/design-tokens`](packages/design-tokens/README.md): the values, with no React or MUI.
2. [`@playground/ui`](packages/ui/README.md): the MUI theme, `AppThemeProvider` and the `Brand*`
   components.
3. The showcase page at [`/design-system`](http://localhost:8080/design-system), also linked from the
   home page. It renders the real tokens, theme and components.

Tokens are centralized so that a value is written once. The theme reads it, the components read the
theme, and every app gets the change.

```tsx
import { colors, spacing } from "@playground/design-tokens";
import { AppThemeProvider, BrandButton } from "@playground/ui";

export function Example() {
  return (
    <AppThemeProvider>
      <BrandButton onClick={() => console.log(colors.brand, spacing.unit)}>Save</BrandButton>
    </AppThemeProvider>
  );
}
```

An app renders `AppThemeProvider` once, at its root. `apps/web` already does this in
`src/routes/__root.tsx`, so pages there use the components directly.

## Getting started

Requires Node.js 22.12 or newer and pnpm (the version is pinned in `package.json`).

```sh
pnpm install
pnpm dev
```

The app is served at http://localhost:8080.

No environment variables are needed yet. See `.env.example`; put real values in `.env.local`.

## Commands

| Command          | What it does                                      |
| ---------------- | ------------------------------------------------- |
| `pnpm dev`       | Starts the development server                     |
| `pnpm build`     | Builds the application for production             |
| `pnpm lint`      | Runs ESLint and Prettier checks in each workspace |
| `pnpm typecheck` | Type-checks each workspace                        |
| `pnpm test`      | Runs Vitest                                       |
| `pnpm clean`     | Removes build output and task logs                |
| `pnpm format`    | Formats the repository with Prettier              |

The production build is written to `apps/web/.output`. In Lovable it is written to `apps/web/dist`
and then copied to `dist/` at the repository root, which is what Lovable publishes.

## How Turborepo manages tasks

`turbo.json` defines the tasks.

- `build` builds dependencies first (`^build`) and caches the output.
- `lint`, `typecheck` and `test` run in parallel. The `transit` task makes their cache invalidate
  when a dependency's source changes.
- `dev` is long-running and never cached.
- The cache lives in `node_modules/.cache/turbo`.

## Working with Lovable

Lovable's preview installs with Bun and starts the root `dev` script with `--port 8080`. To support
that without giving up pnpm:

- `package.json` repeats the workspace list and version pins from `pnpm-workspace.yaml`. Keep the two
  in step when adding a workspace.
- `bun.lock` and `bunfig.toml` exist only for Lovable. `pnpm-lock.yaml` is the lockfile to rely on
  everywhere else.
- Lovable's preview check runs the root `build:dev` script, a development-mode build.
- `scripts/collect-dist.mjs` puts the build output in the root `dist/` folder.
- The root `tsconfig.json` exists so that Lovable's typecheck can find the application.
- The `dev` script ends in `--` so the port reaches Vite through Turborepo.
- `apps/web/vite.config.ts` uses Lovable's TanStack Start preset, which requires the Tailwind Vite
  plugin to be installed even though the app styles with MUI.
