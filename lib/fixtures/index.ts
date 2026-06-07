import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { getEnvConfig } from '../../config/env';
import { BaseApiClient } from '../api/BaseApiClient';
import { AuthManager } from '../auth/AuthManager';
import { loadFixture } from '../../test-data/fixtures/loader';
import { isGenAIEnabled } from '../genai/config';
import { captureDomSnapshot } from '../genai/services/failureExporter';
import { attachFailureArtifacts } from '../reporting/failureContext';

type FrameworkFixtures = {
  envConfig: ReturnType<typeof getEnvConfig>;
  apiClient: BaseApiClient;
  authenticatedPage: Page;
  testData: typeof loadFixture;
};

export const test = base.extend<FrameworkFixtures>({
  envConfig: async ({}, use) => {
    await use(getEnvConfig());
  },

  apiClient: async ({ request }, use) => {
    const client = new BaseApiClient(request);
    await use(client);
  },

  authenticatedPage: async ({ page }, use) => {
    const auth = new AuthManager(page);
    await auth.setupUiSession();
    await use(page);
  },

  testData: async ({}, use) => {
    await use(loadFixture);
  },
});

test.afterEach(async ({ page }, testInfo) => {
  attachFailureArtifacts(testInfo);

  if (!isGenAIEnabled()) return;
  if (testInfo.status === testInfo.expectedStatus) return;
  if (testInfo.project.name === 'api') return;

  const domPath = await captureDomSnapshot(page, testInfo);
  if (domPath) {
    await testInfo.attach('genai-dom-snapshot', {
      path: domPath,
      contentType: 'text/html',
    });
  }
});

export { expect };
