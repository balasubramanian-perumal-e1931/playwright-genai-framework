import { BaseGenAIProvider } from './BaseProvider';
import type {
  FailureContext,
  GeneratedTestSkeleton,
  LocatorSuggestion,
  LocatorSuggestionRequest,
  TestGenerationRequest,
} from '../types';

export class StubGenAIProvider extends BaseGenAIProvider {
  readonly name = 'stub' as const;

  async analyzeFailure(context: FailureContext): Promise<string> {
    return [
      '[Stub Provider] Failure analysis placeholder.',
      `Test: ${context.testTitle}`,
      `Status: ${context.status}`,
      context.error ? `Error: ${context.error}` : '',
      'Connect a real provider (openai | anthropic) to enable AI summarization.',
    ]
      .filter(Boolean)
      .join('\n');
  }

  async suggestLocators(request: LocatorSuggestionRequest): Promise<LocatorSuggestion[]> {
    return [
      {
        selector: `getByRole('button', { name: '${request.elementDescription}' })`,
        strategy: 'role',
        confidence: 0.5,
        rationale: 'Stub suggestion — enable a real provider for AI-generated locators.',
      },
    ];
  }

  async generateTest(request: TestGenerationRequest): Promise<GeneratedTestSkeleton> {
    const fileName = `${request.feature}.${request.scenario}.spec.ts`;
    return {
      specFileName: fileName,
      specContent: [
        "import { test, expect } from '../../../lib/fixtures';",
        '',
        `test.describe('${request.feature} @smoke', () => {`,
        `  test('${request.scenario} @smoke', async ({ page }) => {`,
        '    // TODO: implement steps',
        '  });',
        '});',
      ].join('\n'),
      suggestedLocators: [`locators/${request.feature}/${request.feature}.locators.ts`],
      suggestedPageMethods: [`pages/${request.feature}/${request.feature}Page.ts`],
    };
  }
}
