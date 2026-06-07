# GenAI Roadmap (Phase 4)

## Completed — base setup

- [x] `config/genai/genai.config.json` — feature flags and defaults
- [x] `lib/genai/` — types, config, provider factory, stub provider
- [x] `lib/reporting/GenAIReporter.ts` — exports failure context on test failure
- [x] Fixture hook — captures DOM snapshot on UI test failure
- [x] CLI — `npm run genai` for status, analyze, suggest, generate
- [x] [GENAI-SETUP.md](./GENAI-SETUP.md) — enablement guide

## Planned capabilities

| # | Capability | Status | Location |
|---|------------|--------|----------|
| 1 | Failure context export | **Done (base)** | `lib/genai/services/failureExporter.ts` |
| 2 | Failure analysis (AI summary) | Stub only | `providers/StubProvider.ts` |
| 3 | Locator suggestions | Stub only | `services/locatorSuggestions.ts` |
| 4 | Test generation | Stub only | `services/testGeneration.ts` |
| 5 | Self-healing locators | Not started | TBD |
| 6 | MCP tool integration | Not started | TBD |

## Implementation order (remaining)

1. **OpenAI provider** — implement `OpenAIProvider` extending `BaseGenAIProvider`
2. **Anthropic provider** — implement `AnthropicProvider`
3. **Real failure analysis** — send failure JSON + DOM to provider, return markdown summary
4. **Locator suggestion MCP** — expose `suggestLocators` as MCP tool for IDE integration
5. **Gherkin parser** — accept `.feature` files, output spec + locator + page skeletons
6. **Self-healing locators** — fallback chains in locator files with AI-suggested alternatives

## Enabling GenAI

```bash
GENAI_ENABLED=true
GENAI_PROVIDER=stub        # openai | anthropic (future)
GENAI_API_KEY=your-key
```

See [GENAI-SETUP.md](./GENAI-SETUP.md) for full instructions.

## Extension points

| Location | Purpose |
|----------|---------|
| `lib/genai/index.ts` | Public API exports |
| `lib/genai/providerFactory.ts` | Add new providers here |
| `lib/reporting/GenAIReporter.ts` | Reporter hook |
| `lib/reporting/failureContext.ts` | Failure context builders |
| `lib/genai/cli/index.ts` | CLI commands |
| `TOKEN_CONSUMPTION.md` | Track AI usage costs |
