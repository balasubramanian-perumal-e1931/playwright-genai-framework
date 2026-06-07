# Playwright GenAI Framework

Scalable Playwright + TypeScript test framework template for UI and API automation. Designed for teams to clone, customize, and scale across large engineering organizations.

## Features

- **Layered architecture** — config, locators, pages, tests, lib, utils, test-data
- **UI + API testing** — single Playwright runner with shared fixtures and reporting
- **Multi-environment** — dev, staging, prod via `config/env/`
- **Jenkins-ready** — Groovy pipeline with sharding and HTML/JUnit reports
- **Cross-browser** — Chromium, Firefox, WebKit projects
- **GenAI-ready** — extension points for future AI-assisted testing (Phase 4)

## Quick start

```bash
cp config/env/.env.example .env
npm ci
npx playwright install --with-deps
npm run test:smoke
```

## Project structure

```
config/       Environment and Playwright settings
locators/     Selector definitions
pages/        Page Object classes
tests/        UI and API test specs
test-data/    Fixtures, factories, JSON schemas
lib/          Framework core (fixtures, API client, auth)
utils/        Reusable pure helpers
jenkins/      CI pipeline and Groovy scripts
docs/         Onboarding and conventions
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | UI tests (Chromium) |
| `npm run test:api` | API tests |
| `npm run test:smoke` | Smoke-tagged tests |
| `npm run test:regression` | Regression-tagged tests |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run report` | Open HTML report |

| `npm run log:tokens` | Log AI token usage |
| `npm run genai:status` | Show GenAI config and feature flags |
| `npm run genai -- help` | GenAI CLI (analyze, suggest, generate) |

## GenAI (Phase 4)

Opt-in AI-assisted testing. Enable with `GENAI_ENABLED=true`.

```bash
GENAI_ENABLED=true npm run genai:status
```

See [GenAI Setup](docs/GENAI-SETUP.md) and [GenAI Roadmap](docs/GENAI-ROADMAP.md).

## Documentation

- [Getting Started](docs/GETTING-STARTED.md)
- [Conventions](docs/CONVENTIONS.md)
- [Jenkins CI](docs/CI-JENKINS.md)
- [Upgrade Guide](docs/UPGRADE-GUIDE.md)
- [GenAI Roadmap](docs/GENAI-ROADMAP.md)
- [GenAI Setup](docs/GENAI-SETUP.md)
- [GenAI Roadmap](docs/GENAI-ROADMAP.md)
- [Token Consumption Log](TOKEN_CONSUMPTION.md)

## Framework version

See `frameworkVersion` in `package.json`.

## License

MIT
