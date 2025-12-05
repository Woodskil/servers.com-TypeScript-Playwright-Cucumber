import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { ContactData } from '../support/subscription-contacts';
import { ContactEditPage } from './contact-edit.page';

export class ContactInfoPage extends BasePage {
  private readonly editButton = this.page.locator('button[title="Edit"]');
  private readonly firstName = this.page.locator('//div[./div[contains(text(), "First name")]]//span[normalize-space(text())]');
  private readonly lastName = this.page.locator('//div[./div[contains(text(), "Last name")]]//span[normalize-space(text())]');
  private readonly middleName = this.page.locator('//div[./div[contains(text(), "Middle name")]]//span[normalize-space(text())]');
  private readonly nickname = this.page.locator('//div[./div[contains(text(), "Nickname")]]//span[normalize-space(text())]');
  private readonly email = this.page.locator('//div[./div[contains(text(), "Email")]]//a[normalize-space(text())]');
  private readonly secondaryEmail = this.page.locator('//div[./div[contains(text(), "Secondary email")]]//a[normalize-space(text())]');
  private readonly phone = this.page.locator('//div[./div[contains(text(), "Phone number")]]//span//div[normalize-space(text())]');
  private readonly role = this.page.locator('//div[./div[contains(text(), "Role")]]//span[normalize-space(text())]');
  private readonly company = this.page.locator('//div[./div[contains(text(), "Company")]]//span[normalize-space(text())]');
  private readonly jobTitle = this.page.locator('//div[./div[contains(text(), "Job title")]]//span[normalize-space(text())]');
  private readonly jobRole = this.page.locator('//div[./div[contains(text(), "Job role")]]//span[normalize-space(text())]');
  private readonly comments = this.page.locator('//div[./div[contains(text(), "Comments")]]//p[normalize-space(text())]');

  constructor(page: Page) {
    super(page);
  }

  async openEditPage(): Promise<ContactEditPage> {
    await this.editButton.click();
    const formPage = new ContactEditPage(this.page);
    await formPage.waitForPageLoad();
    return formPage;
  }

  async expectContactDetails(contact: ContactData): Promise<void> {
    await expect(this.firstName).toContainText(contact.firstName);
    await expect(this.middleName).toContainText(contact.middleName);
    await expect(this.lastName).toContainText(contact.lastName);
    await expect(this.nickname).toContainText(contact.nickname);
    await expect(this.email).toContainText(contact.email);
    await expect(this.secondaryEmail).toContainText(contact.secondaryEmail);
    await expect(this.phone).toContainText(contact.phone);
    expect(
      (await this.role.allInnerTexts()).map(t => t.trim()).sort()
    ).toEqual(
      contact.roles.map(t => t.trim()).sort()
    );
    await expect(this.company).toContainText(contact.company);
    await expect(this.jobTitle).toContainText(contact.jobTitle);
    await expect(this.jobRole).toContainText(contact.jobRole);
    await expect(this.comments).toContainText(contact.comments)
  }
}

