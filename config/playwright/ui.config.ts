import type { PlaywrightTestConfig } from '@playwright/test';
import { baseConfig } from './base.config';

export const uiConfig: Partial<PlaywrightTestConfig> = {
  ...baseConfig,
  testDir: '../../tests/ui',
};
