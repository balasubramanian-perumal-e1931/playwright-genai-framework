# Conventions

## Folder ownership

| Folder | Purpose | Editable by teams |
|--------|---------|-------------------|
| `config/env/` | Environment URLs and credential refs | Yes |
| `locators/` | Selectors only | Yes |
| `pages/` | Page Object actions | Yes |
| `tests/` | Test scenarios | Yes |
| `test-data/` | Fixtures, factories, schemas | Yes |
| `lib/` | Framework core | Template maintainers only |
| `utils/` | Pure helpers | Yes |

## Naming

- **Locators:** `<feature>.locators.ts` (e.g. `login.locators.ts`)
- **Pages:** `<Feature>Page.ts` (e.g. `LoginPage.ts`)
- **Tests:** `<feature>.<scenario>.spec.ts` (e.g. `login.valid-credentials.spec.ts`)

## Tags

| Tag | Usage |
|-----|-------|
| `@smoke` | Critical path, fast feedback |
| `@regression` | Full feature coverage |
| `@e2e` | Cross-module journeys |
| `@api` | API test marker |
| `@quarantine` | Known flaky — excluded from CI gate |

## Layer rules

1. Tests import page classes and fixtures — **never** raw locators.
2. Page classes import locators — **never** hard-code selectors inline.
3. Locators contain selector definitions only — **no** clicks or assertions.
4. Secrets live in env vars or Jenkins credentials — **never** in code or JSON config.

## Locator priority

1. `getByTestId('...')`
2. `getByRole(...)`
3. `getByPlaceholder` / `getByLabel`
4. CSS/XPath (last resort — document why)
