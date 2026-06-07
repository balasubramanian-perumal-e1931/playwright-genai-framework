import type { GenAIProvider, GenAIProviderName } from './types';
import { loadGenAIConfig } from './config';
import { StubGenAIProvider } from './providers/StubProvider';

const providerCache = new Map<GenAIProviderName, GenAIProvider>();

export function getGenAIProvider(): GenAIProvider {
  const config = loadGenAIConfig();
  const cached = providerCache.get(config.provider);
  if (cached) return cached;

  let provider: GenAIProvider;

  switch (config.provider) {
    case 'openai':
    case 'anthropic':
      console.warn(
        `[GenAI] Provider "${config.provider}" not implemented yet — falling back to stub.`,
      );
      provider = new StubGenAIProvider();
      break;
    case 'stub':
    default:
      provider = new StubGenAIProvider();
      break;
  }

  providerCache.set(config.provider, provider);
  return provider;
}

export function resetGenAIProviderCache(): void {
  providerCache.clear();
}
