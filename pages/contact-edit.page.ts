import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { ContactData } from '../support/subscription-contacts';
import { roleId } from '../support/subscription-contacts';

export class ContactEditPage extends BasePage {

  private readonly firstNameInput = this.page.locator('[name="fname"]');
  private readonly middleNameInput = this.page.locator('[name="tokens.middlename"]');
  private readonly lastNameInput = this.page.locator('[name="lname"]');
  private readonly nicknameInput = this.page.locator('[name="nickname"]');
  private readonly commentsInput = this.page.locator('textarea[placeholder="Enter comments"]');
  private readonly companyInput = this.page.locator('[name="tokens.company"]');
  private readonly jobTitleInput = this.page.locator('[name="tokens.title"]');
  private readonly jobRoleInput = this.page.locator('[name="tokens.role"]');
  private readonly phoneInput = this.page.locator('[name="phone_number"]');
  private readonly emailInput = this.page.locator('[name="email"]');
  private readonly secondaryEmailInput = this.page.locator('[name="email2"]');
  
  private readonly createButton = this.page.locator('button[type="submit"][title="Create"]');
  private readonly saveButton = this.page.locator('button[type="submit"][title="Save"]');

  constructor(page: Page) {
    super(page);
  }

  async fillContactForm(data: ContactData): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.middleNameInput.fill(data.middleName);
    await this.lastNameInput.fill(data.lastName);
    await this.nicknameInput.fill(data.nickname);
    await this.commentsInput.fill(data.comments);
    await this.setRoleCheckboxes(data.roles);
    await this.companyInput.fill(data.company);
    await this.jobTitleInput.fill(data.jobTitle);
    await this.jobRoleInput.fill(data.jobRole);
    await this.phoneInput.fill(data.phone);
    await this.emailInput.fill(data.email);
    await this.secondaryEmailInput.fill(data.secondaryEmail);
  }

  private async setRoleCheckboxes(roles: string[]): Promise<void> {
    for (const roleName of Object.keys(roleId)) {
      const checkbox = this.page.getByLabel(roleName).first();
      const shouldBeChecked = roles.includes(roleName);
      const isChecked = await checkbox.isChecked().catch(() => false);
      if (shouldBeChecked && !isChecked) {
        if (await checkbox.isEnabled()) {
          await checkbox.check();
        }
      } else if (!shouldBeChecked && isChecked) {
        if (await checkbox.isEnabled()) {
          await checkbox.uncheck();
        }
      }
    }
  }

  async submitCreate(): Promise<void> {
    await this.createButton.click();
  }

  async submitSave(): Promise<void> {
    await this.saveButton.click();
  }
}

