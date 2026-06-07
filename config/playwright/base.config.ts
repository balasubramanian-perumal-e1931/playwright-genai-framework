import type { PlaywrightTestConfig } from '@playwright/test';
import { getEnvConfig } from '../env';

const envConfig = getEnvConfig();

export const baseConfig: Partial<PlaywrightTestConfig> = {
  timeout: envConfig.defaultTimeout,
  expect: {
    timeout: 10_000,
  },
  use: {
    actionTimeout: envConfig.defaultTimeout,
    navigationTimeout: envConfig.defaultTimeout,
  },
};
