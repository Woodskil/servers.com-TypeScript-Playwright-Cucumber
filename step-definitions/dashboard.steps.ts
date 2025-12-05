import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { DashboardPage } from '../pages/dashboard.page';
import { TEST_USER } from '../support/test-users';
import { saveCookiesToWorld } from '../support/hooks';

let dashboard: DashboardPage;

Given('I am logged in to the dashboard', async function (this: CustomWorld) {
  dashboard = new DashboardPage(this.page);
  await dashboard.navigate();
  expect(await dashboard.isOnDashboard(TEST_USER.dashboardEmail)).toBe(true);
});

When('I click on user menu button', async function () {
  await dashboard.clickUserMenuButton(TEST_USER.dashboardEmail);
  await dashboard.waitForPageLoad();
});

When('I click logout', async function () {
  await dashboard.clickLogout();
});

Then('I should be logged in', async function (this: CustomWorld) {
  dashboard = new DashboardPage(this.page);
  expect(await dashboard.isOnDashboard(TEST_USER.dashboardEmail)).toBe(true);
  await saveCookiesToWorld(this);
});

