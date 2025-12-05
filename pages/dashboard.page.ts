import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {


  private readonly userMenuButton = (dashboardEmail: string) => 
    this.page.locator(`button:has(span[title="${dashboardEmail}"])`);
  
  private readonly logoutButton = this.page.locator('span:has-text("Logout")');
  
  constructor(page: Page) {
    super(page);
  }

  async navigate(): Promise<void> {
    await super.navigate('dashboard');
  }

  async clickUserMenuButton(dashboardEmail: string): Promise<void> {
    await this.userMenuButton(dashboardEmail).click();
  }

  async clickLogout(): Promise<void> {
    await this.logoutButton.click();
    await this.waitForPageLoad();
  }
  
  async isOnDashboard(dashboardEmail: string): Promise<boolean> {
    await this.page.waitForURL(/dashboard/, { timeout: 30000 });
    await this.userMenuButton(dashboardEmail).waitFor({ state: 'visible', timeout: 30000 });
    const isUserVisible = await this.userMenuButton(dashboardEmail).isVisible().catch(() => false);
    return isUserVisible && this.page.url().includes('/dashboard');
  }
}

