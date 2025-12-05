import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/login.page';
import { TEST_USER, INVALID_USER } from '../support/test-users';

let loginPage: LoginPage;

Given('I am on the login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('I enter valid credentials', async function (this: CustomWorld) {
  await loginPage.fillCredentials(TEST_USER.login, TEST_USER.password);
});

When('I enter invalid credentials', async function (this: CustomWorld) {
  await loginPage.fillCredentials(INVALID_USER.login, INVALID_USER.password);
});

When('I click sign in button', async function (this: CustomWorld) {
  await loginPage.clickSignIn();
});

Then('I should see a login error', async function (this: CustomWorld) {
  await loginPage.expectErrorMessage("Incorrect email or password");
});

Then('I should be redirected to login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  expect(await loginPage.isLoginPage()).toBe(true);
});

