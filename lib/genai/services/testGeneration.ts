import { isFeatureEnabled } from '../config';
import { getGenAIProvider } from '../providerFactory';
import type { GeneratedTestSkeleton, TestGenerationRequest } from '../types';

export async function generateTest(
  request: TestGenerationRequest,
): Promise<GeneratedTestSkeleton> {
  if (!isFeatureEnabled('testGeneration')) {
    throw new Error(
      'Test generation is disabled. Set GENAI_ENABLED=true and features.testGeneration=true in config/genai/genai.config.json',
    );
  }

  const provider = getGenAIProvider();
  return provider.generateTest(request);
}
