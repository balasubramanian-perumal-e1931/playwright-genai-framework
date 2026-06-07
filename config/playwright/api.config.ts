import type { PlaywrightTestConfig } from '@playwright/test';
import { getEnvConfig } from '../env';
import { baseConfig } from './base.config';

const envConfig = getEnvConfig();

export const apiConfig: Partial<PlaywrightTestConfig> = {
  ...baseConfig,
  testDir: '../../tests/api',
  use: {
    ...baseConfig.use,
    baseURL: envConfig.apiBaseUrl,
  },
};
