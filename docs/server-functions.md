# Server Functions

## Overview

The application uses TanStack Start server functions to execute server-side operations.

Task server functions are implemented in:

`apps/web/src/features/tasks/task.functions.ts`

## Authentication

Protected task operations use:

`requireAuthMiddleware`

The middleware supplies the authenticated user through server-function context.

Use the authenticated user ID from this context when accessing user-owned data.

## Validation

Task inputs are validated using Zod schemas in:

`apps/web/src/features/tasks/task.schemas.ts`

The schemas validate:

- Task IDs
- Task titles
- Descriptions
- Status values
- Due dates
- List filters and pagination
- Create and update payloads

## Task operations

| Function | Purpose |
|---|---|
| `getTasks` | Retrieve the authenticated user's tasks |
| `getTaskById` | Retrieve one owned task |
| `createTask` | Create a task |
| `updateTask` | Update an owned task |
| `deleteTask` | Delete an owned task |

Read operations use GET server functions. Mutations use POST server functions.

## Ownership

Ownership checks are implemented in:

`apps/web/src/features/tasks/task.permissions.ts`

Database queries must scope user-owned records by both the record ID and authenticated user ID.

Never rely on UI restrictions as the security boundary.

## Client-side integration

Task UI code uses TanStack Query for server-state management.

Forms use TanStack Form and Zod validation.

Keep server operations, validation schemas, query logic, and UI components separated by responsibility.

## Error handling

Server functions should return useful errors without exposing private database details or credentials.

Duplicate task titles are handled using the database uniqueness constraint.

## Development practices

- Validate all incoming data.
- Require authentication for protected operations.
- Enforce ownership on every user-owned record operation.
- Keep database access on the server.
- Avoid duplicating server-function implementations in UI components.
