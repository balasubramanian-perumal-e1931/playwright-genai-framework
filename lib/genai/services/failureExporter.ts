import * as fs from 'fs';
import * as path from 'path';
import type { TestCase, TestResult } from '@playwright/test/reporter';
import type { Page, TestInfo } from '@playwright/test';
import { loadGenAIConfig, isFeatureEnabled } from '../config';
import { getGenAIProvider } from '../providerFactory';
import type { FailureContext } from '../types';
import { buildFailureContextFromTestInfo } from '../../reporting/failureContext';

function ensureOutputDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
}

export function buildFailureContext(
  test: TestCase,
  result: TestResult,
  domSnapshotPath?: string,
): FailureContext {
  return {
    testId: test.id,
    testTitle: test.title,
    projectName: test.parent.project()?.name ?? 'unknown',
    status: result.status,
    duration: result.duration,
    error: result.error?.message,
    errorStack: result.error?.stack,
    attachments: result.attachments.map((a) => ({
      name: a.name,
      contentType: a.contentType,
      path: a.path,
    })),
    annotations: test.annotations.map((a) => ({
      type: a.type,
      description: a.description,
    })),
    domSnapshotPath,
    exportedAt: new Date().toISOString(),
  };
}

export async function exportFailureContext(
  test: TestCase,
  result: TestResult,
  domSnapshotPath?: string,
): Promise<string | undefined> {
  const config = loadGenAIConfig();
  if (!config.enabled || !config.exportFailureContext) return undefined;
  if (result.status === 'passed' || result.status === 'skipped') return undefined;

  const context = buildFailureContext(test, result, domSnapshotPath);
  ensureOutputDir(config.outputDir);

  const fileName = `${sanitizeFileName(test.id)}.json`;
  const filePath = path.join(config.outputDir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(context, null, 2), 'utf-8');

  if (isFeatureEnabled('failureAnalysis')) {
    const provider = getGenAIProvider();
    const summary = await provider.analyzeFailure(context);
    const summaryPath = path.join(config.outputDir, `${sanitizeFileName(test.id)}.analysis.txt`);
    fs.writeFileSync(summaryPath, summary, 'utf-8');
  }

  return filePath;
}

export async function captureDomSnapshot(page: Page, testInfo: TestInfo): Promise<string | undefined> {
  const config = loadGenAIConfig();
  if (!config.enabled || !config.captureDomSnapshot) return undefined;
  if (testInfo.status === testInfo.expectedStatus) return undefined;

  try {
    ensureOutputDir(config.outputDir);
    const fileName = `${sanitizeFileName(testInfo.testId)}.dom.html`;
    const filePath = path.join(config.outputDir, fileName);
    const html = await page.content();
    fs.writeFileSync(filePath, html, 'utf-8');
    return filePath;
  } catch {
    return undefined;
  }
}

export async function exportFailureFromTestInfo(
  testInfo: TestInfo,
  domSnapshotPath?: string,
): Promise<void> {
  const config = loadGenAIConfig();
  if (!config.enabled || !config.exportFailureContext) return;
  if (testInfo.status === testInfo.expectedStatus) return;

  const context = buildFailureContextFromTestInfo(testInfo, domSnapshotPath);
  ensureOutputDir(config.outputDir);

  const fileName = `${sanitizeFileName(testInfo.testId)}.json`;
  const filePath = path.join(config.outputDir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(context, null, 2), 'utf-8');

  if (isFeatureEnabled('failureAnalysis')) {
    const provider = getGenAIProvider();
    const summary = await provider.analyzeFailure(context as FailureContext);
    const summaryPath = path.join(config.outputDir, `${sanitizeFileName(testInfo.testId)}.analysis.txt`);
    fs.writeFileSync(summaryPath, summary, 'utf-8');
  }
}
