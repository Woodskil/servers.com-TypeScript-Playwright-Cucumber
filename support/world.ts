import { Page, BrowserContext, Browser, Cookie } from '@playwright/test';
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import type { ContactData } from '../support/subscription-contacts';

/**
 * Custom World class to share state between step definitions
 */
export class CustomWorld extends World {
  page!: Page;
  context!: BrowserContext;
  browser!: Browser;
  parameters: any;
  currentContact?: ContactData;
  currentContactID?: string;
  savedCookies?: Cookie[];

  constructor(options: IWorldOptions) {
    super(options);
    this.parameters = options.parameters || {};
  }
}

// Set the custom world as the default
setWorldConstructor(CustomWorld);

