# Jenkins CI Integration

## Pipeline location

- Main entry: [`jenkins/Jenkinsfile`](../jenkins/Jenkinsfile)
- Shared params: [`config/jenkins/pipeline-params.groovy`](../config/jenkins/pipeline-params.groovy)
- Scripts: [`jenkins/scripts/`](../jenkins/scripts/)

## Parameters

| Parameter | Values | Description |
|-----------|--------|-------------|
| `TEST_ENV` | dev, staging, prod | Target environment |
| `SUITE` | smoke, regression, all | Tag filter |
| `TYPE` | ui, api, all | Test type |
| `SHARD` | e.g. 1/4 | Parallel shard |
| `PROJECT` | ui-chromium, ui-firefox, ui-webkit | Browser project |
| `PUBLISH_REPORT` | true/false | Archive HTML report |

## Stages

1. Checkout
2. Setup (`npm ci`, Playwright browsers)
3. Lint (TypeScript + ESLint)
4. Run Tests (UI and/or API with sharding)
5. Publish Report (HTML + JUnit)

## Sharding example

Run 4 parallel Jenkins agents with:

- Agent 1: `SHARD=1/4`
- Agent 2: `SHARD=2/4`
- Agent 3: `SHARD=3/4`
- Agent 4: `SHARD=4/4`

## Credentials

Bind Jenkins credentials to env vars referenced in `config/env/*.env.json`:

- `ADMIN_USERNAME` / `ADMIN_PASSWORD`
- `API_TOKEN`

## Local CI simulation

```bash
CI=true TEST_ENV=dev npm run test:smoke
```
