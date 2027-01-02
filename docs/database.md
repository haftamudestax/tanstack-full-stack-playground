# Database

## Technology

The project uses:

- PostgreSQL
- Drizzle ORM
- Drizzle Kit
- postgres.js
- Supabase-managed authentication identities

The database workspace is `@playground/database`.

## Location

```text
database/
  src/
    client.ts
    index.ts
    schema/
      index.ts
      users.ts
      tasks.ts
      tags.ts
      task-tags.ts
  drizzle/
  drizzle.config.ts
```

## Schema

The current application schema includes:

| Table | Responsibility |
|---|---|
| `users` | Application profile linked to Supabase Auth |
| `tasks` | User-owned tasks |
| `tags` | Task labels |
| `task_tags` | Task/tag relationships |

The application user ID reuses the UUID from Supabase Auth. The `users.id` column references `auth.users.id`.

Tasks belong to application users. Task status values are:

- `open`
- `in_progress`
- `completed`

Task titles are unique per user.

## Database connection

`database/src/client.ts` provides:

- `createDatabase(connectionString)` to create a Drizzle database instance.
- `getDatabase()` to access the cached application database instance.
- `closeDatabase()` to close the cached connection.

The application reads its server-side connection string from `DATABASE_URL`.

Never expose the database connection string to browser code.

## Environment configuration

Drizzle Kit loads environment variables through `dotenv/config`.

The Drizzle configuration is located at:

`database/drizzle.config.ts`

It expects `DATABASE_URL` to be available when Drizzle Kit runs from the database workspace.

Configure the variable in the environment used to execute the command. A local `database/.env` file can be used for local Drizzle Kit commands.

Do not commit environment files containing secrets.

## Drizzle configuration

The configuration uses:

- PostgreSQL dialect
- Schema: `./src/schema/index.ts`
- Migration output: `./drizzle`
- Strict mode
- Verbose output

## Database commands

Run these commands from the repository root:

```powershell
pnpm --filter @playground/database db:generate
pnpm --filter @playground/database db:migrate
pnpm --filter @playground/database db:studio
pnpm --filter @playground/database db:seed
```

### Generate migrations

```powershell
pnpm --filter @playground/database db:generate
```

Generates migration files based on schema changes.

### Apply migrations

```powershell
pnpm --filter @playground/database db:migrate
```

Applies pending migrations to the configured PostgreSQL database.

### Open Drizzle Studio

```powershell
pnpm --filter @playground/database db:studio
```

### Seed data

```powershell
pnpm --filter @playground/database db:seed
```

Runs the database seed script.

## Important practices

- Review generated migrations before applying them.
- Do not run migrations against an unintended database.
- Keep database access in server-side code.
- Never commit database credentials.
- Preserve the Supabase Auth relationship for application users.
