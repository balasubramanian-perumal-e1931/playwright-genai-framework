import { Page, Locator } from '@playwright/test';
import { getEnvConfig } from '../../config/env';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly config = getEnvConfig();

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
  }
}
