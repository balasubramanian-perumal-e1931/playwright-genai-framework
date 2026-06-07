import type {
  FailureContext,
  GenAIProvider,
  GenAIProviderName,
  GeneratedTestSkeleton,
  LocatorSuggestion,
  LocatorSuggestionRequest,
  TestGenerationRequest,
} from '../types';

export abstract class BaseGenAIProvider implements GenAIProvider {
  abstract readonly name: GenAIProviderName;

  abstract analyzeFailure(context: FailureContext): Promise<string>;
  abstract suggestLocators(request: LocatorSuggestionRequest): Promise<LocatorSuggestion[]>;
  abstract generateTest(request: TestGenerationRequest): Promise<GeneratedTestSkeleton>;
}
