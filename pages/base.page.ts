import { Page } from '@playwright/test';
import { ENV } from '../support/env';

export class BasePage {
  protected readonly page: Page;
  readonly baseURL = ENV.baseURL;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForPageLoad(): Promise<void> {
    const preloader = this.page.locator('#preloader');
    const isVisible = await preloader.isVisible().catch(() => false);
    if (isVisible) {
      await preloader.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
    }
  }

  async navigate(path: string): Promise<void> {
    await this.page.goto(`${this.baseURL}/${path}`);
    await this.waitForPageLoad();
  }
}

