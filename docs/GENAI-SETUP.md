# GenAI Setup (Phase 4 Base)

GenAI is **opt-in**. The base setup provides config, failure export, a stub provider, and a CLI. Real AI providers (OpenAI, Anthropic) are wired for future implementation.

## Enable GenAI

1. Copy env vars into `.env`:

```bash
GENAI_ENABLED=true
GENAI_PROVIDER=stub
GENAI_API_KEY=          # required when real providers are added
```

2. Review [`config/genai/genai.config.json`](../config/genai/genai.config.json):

```json
{
  "enabled": false,
  "exportFailureContext": true,
  "captureDomSnapshot": true,
  "features": {
    "failureAnalysis": true,
    "locatorSuggestions": false,
    "testGeneration": false,
    "selfHealingLocators": false
  }
}
```

3. Check status:

```bash
GENAI_ENABLED=true npm run genai:status
```

## What runs when enabled

| Component | Trigger | Output |
|-----------|---------|--------|
| Fixture `afterEach` | UI test failure | DOM snapshot → `test-results/genai/<id>.dom.html` |
| `GenAIReporter` | Any test failure | Failure JSON + analysis txt → `test-results/genai/` |
| CLI | Manual | Analyze failures, preview locators/tests |

## CLI commands

```bash
# Show config and feature flags
npm run genai:status

# Analyze an exported failure
npm run genai -- analyze-failure --file test-results/genai/<test-id>.json

# Preview locator suggestions (stub)
npm run genai -- suggest-locators --dom test-results/genai/<id>.dom.html --element "Add todo"

# Generate test skeleton (stub)
npm run genai -- generate-test --feature checkout --scenario guest-payment
```

## Architecture

```
config/genai/genai.config.json     Feature flags + defaults
lib/genai/
  config.ts                        Env + file config loader
  types.ts                         Shared interfaces
  providerFactory.ts               Provider resolution
  providers/
    BaseProvider.ts                Abstract provider
    StubProvider.ts                No-op / preview provider
  services/
    failureExporter.ts             Export failure JSON + analysis
    locatorSuggestions.ts          Locator service (feature-gated)
    testGeneration.ts              Test gen service (feature-gated)
  cli/index.ts                     CLI entry point
lib/reporting/
  GenAIReporter.ts                 Playwright reporter hook
  failureContext.ts                Failure context builders
```

## CI integration

GenAI artifacts land in `test-results/genai/`. Archive alongside Playwright reports in Jenkins:

```groovy
archiveArtifacts artifacts: 'test-results/genai/**', allowEmptyArchive: true
```

Enable in CI by setting `GENAI_ENABLED=true` as a Jenkins parameter.

## Next steps (future phases)

See [GENAI-ROADMAP.md](./GENAI-ROADMAP.md) for:

- OpenAI / Anthropic provider implementations
- MCP tool for locator suggestions
- Gherkin → spec generator
- Self-healing locator chains
