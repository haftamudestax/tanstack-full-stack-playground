# Authentication

## Overview

The application uses Supabase Auth with the Supabase SSR package.

The application supports authentication flows including:

- Sign up
- Sign in
- Sign out
- Password recovery
- Password reset
- Authentication callback
- Protected application routes

## Implementation

Authentication code is located in:

```text
apps/web/src/features/auth/
apps/web/src/lib/supabase/
```

The Supabase clients are separated by execution environment:

- `browser.ts` creates the browser client.
- `server.ts` creates the server client.

Both clients use `@supabase/ssr`.

## Environment variables

The application requires:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

These values must be configured in the web application's environment.

The `VITE_` prefix means these values are available to browser code. Never put a service-role key or other private secret in a `VITE_` variable.

## Authentication middleware

The authentication middleware is located in:

`apps/web/src/features/auth/auth.middleware.ts`

It uses the Supabase server client to retrieve the authenticated user.

If authentication fails, the middleware rejects the request.

If authentication succeeds, it provides the authenticated user's ID and email through server-function context.

Server functions requiring authentication should use `requireAuthMiddleware`.

## Protected routes

Authenticated routes are organized under the `_auth` route layout.

The route guard redirects unauthenticated visitors to the sign-in page.

The application shell and navigation are managed at the root route.

## User identity

Supabase Auth owns the authentication identity.

The application's `users` table references the corresponding `auth.users` UUID.

Application records should use the authenticated user ID from trusted server context rather than accepting an arbitrary user ID from the browser.

## Security practices

- Never trust a user ID supplied by the browser for ownership decisions.
- Verify ownership in server-side operations.
- Keep private secrets out of browser code.
- Use the server Supabase client for server-side authentication.
- Do not bypass authentication middleware for protected operations.
