import { isFeatureEnabled } from '../config';
import { getGenAIProvider } from '../providerFactory';
import type { LocatorSuggestion, LocatorSuggestionRequest } from '../types';

export async function suggestLocators(
  request: LocatorSuggestionRequest,
): Promise<LocatorSuggestion[]> {
  if (!isFeatureEnabled('locatorSuggestions')) {
    throw new Error(
      'Locator suggestions are disabled. Set GENAI_ENABLED=true and features.locatorSuggestions=true in config/genai/genai.config.json',
    );
  }

  const provider = getGenAIProvider();
  return provider.suggestLocators(request);
}
