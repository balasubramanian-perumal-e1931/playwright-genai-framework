# Getting Started

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

```bash
git clone <your-team-repo-url>
cd playwright-genai-framework
cp config/env/.env.example .env
npm ci
npx playwright install --with-deps
```

## Run tests

```bash
# All tests
npm test

# UI only (Chromium)
npm run test:ui

# API only
npm run test:api

# Smoke suite
npm run test:smoke

# View report
npm run report
```

## Environment

Set `TEST_ENV` to `dev`, `staging`, or `prod`. Config loads from `config/env/<env>.env.json`.

## Write your first test

1. Add locators in `locators/<domain>/`
2. Create a page class in `pages/<domain>/`
3. Write a spec in `tests/ui/smoke/` or `tests/api/smoke/`
4. Tag with `@smoke`, `@regression`, or `@e2e`

See [CONVENTIONS.md](./CONVENTIONS.md) for naming and layer rules.
