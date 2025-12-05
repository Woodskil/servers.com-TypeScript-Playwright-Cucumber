import { Before, After, BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page, request } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ENV } from '../support/env';
import { FirstContact, roleId, generateContactData } from '../support/subscription-contacts';

setDefaultTimeout(60 * 1000); // 60 seconds

let browser: Browser;
let context: BrowserContext;
let page: Page;

BeforeAll(async function () {
  // This runs once before all scenarios
  console.log('Starting test execution...');
});

Before(async function (this: CustomWorld) {
// Get browser type from world parameters or default to chromium
const browserType = this.parameters?.browser || 'chromium';
const isHeaded = this.parameters?.headed || false;

// Launch browser based on type
switch (browserType.toLowerCase()) {
  case 'firefox':
    browser = await firefox.launch({ headless: !isHeaded });
    break;
  case 'webkit':
    browser = await webkit.launch({ headless: !isHeaded });
    break;
  default:
    browser = await chromium.launch({ headless: !isHeaded });
}

context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: {
    dir: 'videos/',
  },
});

// Set CookieConsent cookie before each scenario
await context.addCookies([
  {
    name: 'CookieConsent',
    value:
      "{stamp:%27/D+W4p54eFHA/d9UrXg81fBQYJPmRnK+RQZ1xdc7OtT9GRnrEKJY7Q==%27%2Cnecessary:true%2Cpreferences:false%2Cstatistics:false%2Cmarketing:false%2Cmethod:%27explicit%27%2Cver:1%2Cutc:1764699064980%2Cregion:%27ar%27}",
    domain: 'portal.servers.com',
    path: '/',
    httpOnly: false,
    secure: true,
    sameSite: 'Lax',
  },
]);

// Create new page and attach to world
page = await context.newPage();
this.page = page;
this.context = context;
this.browser = browser;
});

Before('@login', async function (this: CustomWorld) {  
  this.savedCookies = undefined;
});

Before('not @login', async function (this: CustomWorld) {
  if (this.savedCookies && this.savedCookies.length > 0) {
    await applyCookiesFromWorld(this);
  } 
  else {
    const response = await this.context.request.post(`${ENV.baseURL}/auth/login`, {
      data: {
        email: ENV.loginEmail,
        password: ENV.loginPassword,
      },
    });

    if (!response.ok()) {
      throw new Error(`Login failed: ${response.status()} ${response.statusText()}`);
    }

    await saveCookiesToWorld(this);
  }
});

Before('@subscriptions and @api-setup', async function (this: CustomWorld) {
  if (!this.savedCookies || this.savedCookies.length === 0) {
    throw new Error('Cannot create subscription contact: no saved cookies in world.');
  }
  await applyCookiesFromWorld(this);

  const contact = generateContactData(FirstContact);
  const payload = {
    fname: contact.firstName,
    lname: contact.lastName,
    nickname: contact.nickname,
    email: contact.email,
    email2: contact.secondaryEmail,
    phone_number: contact.phone,
    role: contact.roles.map(roleName => roleId[roleName]).join(""),
    tokens: {
      middlename: contact.middleName,
      company: contact.company,
      title: contact.jobTitle,
      role: contact.jobRole,
      note: contact.comments,
      phone: [],
      url: []
    }
  };

  const response = await this.context.request.post(`${ENV.baseURL}/rest/contacts/`, {
    data: payload
  });

  if (!response.ok()) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`Failed to create subscription contact: ${response.status()} ${response.statusText()}. ${errorText}`);
  }

  const responseData = await response.json();
  this.currentContactID = responseData.data?.id?.toString();
  this.currentContact = contact;

  if (!this.currentContactID) {
    throw new Error(`Contact created but no ID returned in response. Response data: ${JSON.stringify(responseData)}`);
  }
});

After('@logout', async function (this: CustomWorld) {
  // Clear cookies from world after logout scenario
  this.savedCookies = undefined;
});

After('@subscriptions', async function (this: CustomWorld) {
  if (!this.currentContactID) {
    return;
  }

  if (!this.savedCookies || this.savedCookies.length === 0) {
    console.warn('Cannot delete subscription contact: no saved cookies in world');
    this.currentContactID = undefined;
    return;
  }

  // Create storageState object with saved cookies
  const storageState = {
    cookies: this.savedCookies,
    origins: []
  };

  const requestContext = await request.newContext({
    baseURL: ENV.baseURL,
    storageState: storageState as any
  });

  try {
    const response = await requestContext.delete(`/rest/contacts/${this.currentContactID}/`);
  } catch (error) {
    console.error(`Error deleting subscription contact ${this.currentContactID}:`, error);
  } finally {
    await requestContext.dispose();
    this.currentContactID = undefined;
  }
});

After(async function (this: CustomWorld) {
  // Clean up after each scenario
  try {
    if (this.page) {
      await this.page.close();
    }
  } catch (error) {
    // Ignore errors
  }
  
  try {
    if (this.context) {
      await this.context.close();
    }
  } catch (error) {
    // Ignore errors
  }
  
  try {
    if (this.browser) {
      await this.browser.close();
    }
  } catch (error) {
    // Ignore errors
  }
});

AfterAll(async function () {
  console.log('Test execution completed.');

  try {
    if (browser) {
      await browser.close();
    }
  } catch {
    // ignore
  }
});

/**
 * Save cookies from browser context to world state
 */
export async function saveCookiesToWorld(world: CustomWorld): Promise<void> {
  if (!world.context) {
    return;
  }
  try {
    const cookies = await world.context.cookies();
    // Filter only necessary cookies for authentication
    world.savedCookies = cookies.filter(cookie => 
      cookie.name === 'rack.session' || 
      cookie.name.startsWith('_pk_') ||
      cookie.name === 'CookieConsent' ||
      cookie.name.startsWith('serverscom')
    );
  } catch (error) {
    console.error('Error saving cookies to world:', error);
  }
}

/**
 * Apply saved cookies from world to browser context
 */
async function applyCookiesFromWorld(world: CustomWorld): Promise<void> {
  if (!world.context || !world.savedCookies || world.savedCookies.length === 0) {
    return;
  }
  try {
    await world.context.addCookies(world.savedCookies);
  } catch (error) {
    console.error('Error applying cookies from world:', error);
  }
}
