import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';
import { isGenAIEnabled, loadGenAIConfig } from '../genai/config';
import { exportFailureContext } from '../genai/services/failureExporter';

class GenAIReporter implements Reporter {
  private enabled = false;
  private outputDir = 'test-results/genai';
  private exportedCount = 0;

  onBegin(_config: FullConfig, _suite: Suite): void {
    this.enabled = isGenAIEnabled();
    if (this.enabled) {
      this.outputDir = loadGenAIConfig().outputDir;
      console.log(`[GenAI] Reporter active — exporting failures to ${this.outputDir}`);
    }
  }

  async onTestEnd(test: TestCase, result: TestResult): Promise<void> {
    if (!this.enabled) return;
    if (result.status === 'passed' || result.status === 'skipped') return;

    const domAttachment = result.attachments.find(
      (a) => a.name === 'genai-dom-snapshot' && a.path,
    );
    const exported = await exportFailureContext(test, result, domAttachment?.path);
    if (exported) this.exportedCount += 1;
  }

  onEnd(_result: FullResult): void {
    if (this.enabled && this.exportedCount > 0) {
      console.log(`[GenAI] Exported ${this.exportedCount} failure context file(s) to ${this.outputDir}`);
    }
  }
}

export default GenAIReporter;
