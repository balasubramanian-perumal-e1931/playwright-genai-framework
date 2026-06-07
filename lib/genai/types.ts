export type GenAIProviderName = 'stub' | 'openai' | 'anthropic';

export interface GenAIFeatureFlags {
  failureAnalysis: boolean;
  locatorSuggestions: boolean;
  testGeneration: boolean;
  selfHealingLocators: boolean;
}

export interface GenAIConfig {
  enabled: boolean;
  exportFailureContext: boolean;
  captureDomSnapshot: boolean;
  outputDir: string;
  provider: GenAIProviderName;
  apiKeyRef: string;
  model?: string;
  features: GenAIFeatureFlags;
}

export interface FailureContext {
  testId: string;
  testTitle: string;
  projectName: string;
  status: string;
  duration: number;
  error?: string;
  errorStack?: string;
  attachments: Array<{
    name: string;
    contentType: string;
    path?: string;
  }>;
  annotations: Array<{
    type: string;
    description?: string;
  }>;
  domSnapshotPath?: string;
  exportedAt: string;
}

export interface LocatorSuggestionRequest {
  domSnapshot: string;
  elementDescription: string;
  pageUrl?: string;
}

export interface LocatorSuggestion {
  selector: string;
  strategy: 'testid' | 'role' | 'label' | 'text' | 'css';
  confidence: number;
  rationale: string;
}

export interface TestGenerationRequest {
  feature: string;
  scenario: string;
  gherkinSteps?: string[];
  tags?: string[];
}

export interface GeneratedTestSkeleton {
  specFileName: string;
  specContent: string;
  suggestedLocators: string[];
  suggestedPageMethods: string[];
}

export interface GenAIProvider {
  readonly name: GenAIProviderName;
  analyzeFailure(context: FailureContext): Promise<string>;
  suggestLocators(request: LocatorSuggestionRequest): Promise<LocatorSuggestion[]>;
  generateTest(request: TestGenerationRequest): Promise<GeneratedTestSkeleton>;
}
