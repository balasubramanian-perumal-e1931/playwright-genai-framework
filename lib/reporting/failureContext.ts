import type { TestInfo } from '@playwright/test';
import type { FailureContext } from '../genai/types';

export function attachFailureArtifacts(testInfo: TestInfo): void {
  if (testInfo.status !== testInfo.expectedStatus) {
    const screenshot = testInfo.attachments.find((a) => a.name === 'screenshot');
    if (screenshot?.path) {
      testInfo.annotations.push({
        type: 'failure-screenshot',
        description: screenshot.path,
      });
    }
  }
}

export function buildFailureContextFromTestInfo(
  testInfo: TestInfo,
  domSnapshotPath?: string,
): Omit<FailureContext, 'projectName'> & { projectName?: string } {
  return {
    testId: testInfo.testId,
    testTitle: testInfo.title,
    projectName: testInfo.project.name,
    status: testInfo.status ?? 'unknown',
    duration: testInfo.duration,
    error: testInfo.error?.message,
    errorStack: testInfo.error?.stack,
    attachments: testInfo.attachments.map((a) => ({
      name: a.name,
      contentType: a.contentType,
      path: a.path,
    })),
    annotations: testInfo.annotations.map((a) => ({
      type: a.type,
      description: a.description,
    })),
    domSnapshotPath,
    exportedAt: new Date().toISOString(),
  };
}

export function exportFailureContextForGenAI(
  testInfo: TestInfo,
  domSnapshotPath?: string,
): Record<string, unknown> {
  return buildFailureContextFromTestInfo(testInfo, domSnapshotPath);
}
