# Tests

Organize specs by type and suite:

- `ui/smoke/` — critical UI path (`@smoke`)
- `ui/regression/` — full UI coverage (`@regression`)
- `ui/e2e/` — cross-module journeys (`@e2e`)
- `api/smoke/` — API health checks (`@api @smoke`)
- `api/regression/` — API CRUD and validation (`@api @regression`)

Use fixtures from `lib/fixtures/index.ts`.
