import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { ContactEditPage } from './contact-edit.page';
import { ContactInfoPage } from './contact-info.page';
import type { ContactData } from '../support/subscription-contacts';

export class AccountSettingsPage extends BasePage {
  
  private readonly createButton = this.page.locator('a[role="button"][title="Create"]')

  private readonly subsBlock = this.page.locator('//h2[.//span[contains(., "Subscriptions")]]/ancestor::div[@role="region"][1]');
  private readonly subsFilterInput = this.subsBlock.locator('//input[@placeholder="Search"]');
  private readonly subsRows = this.subsBlock.locator('table tbody tr');
  private readonly subsName = this.subsRows.locator('td[data-label="Name"] a');
  private readonly subsNickname = this.subsRows.locator('td[data-label="Nickname"]');
  private readonly subsType = this.subsRows.locator('//td[@data-label="Type"]//span[normalize-space(text())]');
  private readonly subsEmails = this.subsRows.locator('//td[@data-label="Emails"]//a');
  private readonly subsPhone = this.subsRows.locator('td[data-label="Phone"]');
  private readonly subsDeleteButton = this.subsRows.locator('button[type="button"]');

  private readonly deleteConfirmButton = this.page.getByTitle('Delete').first();
  private readonly successConfirmation = this.page.locator('//span[text()="Success"]');
  private readonly noSubsAlert = this.page.locator('//span[@data-alert-level="default"]//span[text()="No subscriptions found"]');

  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await super.navigate('account');
  }

  async openCreateContactForm(): Promise<ContactEditPage> {
    await this.createButton.click();
    const formPage = new ContactEditPage(this.page);
    await formPage.waitForPageLoad();
    return formPage;
  }

  async openContactInfoPage(fullName: string): Promise<ContactInfoPage> {
    await this.subsName.filter({ hasText: fullName }).first().click();
    const formPage = new ContactInfoPage(this.page);
    await formPage.waitForPageLoad();
    return formPage;
  }

  async expectOnlyContact(contact: ContactData): Promise<void> {
    expect(await this.subsRows.count()).toBe(1);
    await expect(this.subsName).toContainText(contact.firstName + ' ' + contact.lastName);
    await expect(this.subsNickname).toContainText(contact.nickname);
    expect(
      (await this.subsType.allInnerTexts()).map(t => t.trim()).sort()
    ).toEqual(
      contact.roles.map(t => t.trim()).sort()
    );
    expect(
      (await this.subsEmails.allInnerTexts()).map(t => t.trim()).sort()
    ).toEqual(
      [contact.email, contact.secondaryEmail].map(t => t.trim()).sort()
    );
    await expect(this.subsPhone).toContainText(contact.phone);
  }

  async deletefirstContact(): Promise<void> {
    await this.subsDeleteButton.first().click();
    await this.deleteConfirmButton.click();
    await this.successConfirmation.waitFor({ state: 'visible', timeout: 30000 });
  }

  async filterContacts(searchTerm: string): Promise<void> {
    await this.subsFilterInput.fill(searchTerm);
    await this.page.waitForLoadState('networkidle');
  }

  async expectNoContacts(): Promise<void> {
    await expect(this.noSubsAlert).toBeVisible();
  }
}

