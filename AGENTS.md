<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Architecture

- Turborepo monorepo: `apps/web`, `packages/{design-tokens,ui,config}`, and `database` at the root; import across workspaces by package name with `workspace:*`, so boundaries stay explicit.
- pnpm is the package manager; `package.json` `workspaces`/`overrides` and `bun.lock` mirror it, because Lovable's preview installs with Bun.
- Styling is Material UI with values from `@playground/design-tokens` (no Tailwind classes or shadcn), so tokens stay the single source.
- `design-tokens` imports no React or MUI, so any UI framework can reuse it.
- Shared packages export TypeScript source with no build step; Vite compiles them with the app.
- Work on `main`; the user creates and merges branches.
- Root `build`/`build:dev` must leave the output in root `dist/`, and a root `tsconfig.json` must exist, because Lovable's publish step checks both.
