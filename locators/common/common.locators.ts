import { Page } from '@playwright/test';

export const commonLocators = {
  header: (page: Page) => page.locator('header'),
  footer: (page: Page) => page.locator('footer'),
  loadingSpinner: (page: Page) => page.getByTestId('loading-spinner'),
};
