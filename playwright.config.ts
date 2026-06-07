import { defineConfig, devices } from '@playwright/test';
import { getEnvConfig } from './config/env';
import { isGenAIEnabled } from './lib/genai/config';

const envConfig = getEnvConfig();
const isCI = !!process.env.CI;

const reporters: Parameters<typeof defineConfig>[0]['reporter'] = [
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
];

if (isGenAIEnabled()) {
  reporters.push(['./lib/reporting/GenAIReporter.ts']);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : undefined,
  reporter: reporters,
  use: {
    baseURL: envConfig.baseUrl,
    actionTimeout: envConfig.defaultTimeout,
    navigationTimeout: envConfig.defaultTimeout,
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'ui-firefox',
      testDir: './tests/ui',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'ui-webkit',
      testDir: './tests/ui',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: envConfig.apiBaseUrl,
      },
    },
  ],
});
