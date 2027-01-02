# Testing

## Overview

The repository uses:

- Vitest for unit and component tests.
- React Testing Library for UI tests.
- user-event for user interactions.
- Cypress for browser end-to-end tests.

Tests are organized by responsibility.

## Test locations

```text
apps/web/src/
  **/*.test.ts
  **/*.test.tsx

test/
  integration/
  e2e/
    cypress/
      cypress.config.ts
      e2e/
      fixtures/
      support/
  coverage/
    vitest/
    cypress/
```

Unit and component tests remain beside the source files.

Integration tests belong in `test/integration/`.

Cypress tests belong in `test/e2e/cypress/e2e/`.

## Run tests

From the repository root:

### Unit and component tests

```powershell
pnpm test:unit
```

Runs workspace test scripts through Turborepo.

### Integration tests

```powershell
pnpm test:integration
```

Uses:

`apps/web/vitest.integration.config.ts`

The integration test directory is currently reserved for future tests. The configuration allows an empty directory with `passWithNoTests: true`.

Do not point integration tests at a production database. Database integration tests should use an isolated test database and test identities.

### Cypress end-to-end tests

```powershell
pnpm test:e2e
```

The command starts the web application, waits for the configured local URL, and runs Cypress.

The Cypress project is:

`test/e2e/cypress`

To open Cypress interactively:

```powershell
pnpm exec cypress open --project test/e2e/cypress
```

To run Cypress directly:

```powershell
pnpm exec cypress run --project test/e2e/cypress
```

The Cypress base URL is:

`http://127.0.0.1:8080`

### Full test pipeline

```powershell
pnpm test
```

Runs the stages in this order:

1. Unit and component tests
2. Integration tests
3. Cypress end-to-end tests

### Coverage

```powershell
pnpm test:coverage
```

Runs the web application's Vitest coverage command.

Vitest coverage reports are written to:

`test/coverage/vitest/`

Cypress videos and screenshots are written under:

`test/coverage/cypress/`

## Current test scope

Authentication pages, home page, protected routes, task components, validation schemas, utilities, and permissions have automated tests.

Authenticated task CRUD browser testing is not configured against a dedicated Supabase test project. Do not use production credentials or production data to automate these tests.

## Writing tests

Prefer tests that are:

- Deterministic
- Independent
- Focused on one behavior
- Explicit about expected results
- Safe to run repeatedly

Mock external services when testing isolated application behavior.

Use isolated infrastructure when a test needs a real database or authentication provider.
