export type {
  FailureContext,
  GenAIConfig,
  GenAIFeatureFlags,
  GenAIProvider,
  GenAIProviderName,
  GeneratedTestSkeleton,
  LocatorSuggestion,
  LocatorSuggestionRequest,
  TestGenerationRequest,
} from './types';

export { loadGenAIConfig, isGenAIEnabled, isFeatureEnabled, resolveGenAIApiKey } from './config';
export { getGenAIProvider, resetGenAIProviderCache } from './providerFactory';
export { suggestLocators } from './services/locatorSuggestions';
export { generateTest } from './services/testGeneration';
export {
  exportFailureContext,
  captureDomSnapshot,
  exportFailureFromTestInfo,
  buildFailureContext,
} from './services/failureExporter';
