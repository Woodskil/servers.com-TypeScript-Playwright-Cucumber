import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { AccountSettingsPage } from '../pages/account-settings.page';
import { ContactInfoPage } from '../pages/contact-info.page';
import { FirstContact, SecondContact, generateContactData } from '../support/subscription-contacts';
import type { ContactData } from '../support/subscription-contacts';

Given('I am logged in to the account settings page', async function (this: CustomWorld) {
  const accountSettings = new AccountSettingsPage(this.page);
  await accountSettings.navigate();

});

When('I create a subscription contact with all fields filled', async function (this: CustomWorld) {
  const accountSettings = new AccountSettingsPage(this.page);
  const contact = generateContactData(FirstContact);
  this.currentContact = contact;
  const formPage = await accountSettings.openCreateContactForm();
  await formPage.fillContactForm(contact);
  await formPage.submitCreate();
});

Then('the contact info page should display the subscription contact data', async function (this: CustomWorld) {
  const contact = ensureCurrentContact(this);
  const contactInfoPage = new ContactInfoPage(this.page);
  await contactInfoPage.waitForPageLoad();
  await contactInfoPage.expectContactDetails(contact);
  this.currentContactID = this.page.url().split('/').filter(Boolean).pop();
});

Then('the subscription contact should be present in the table', async function (this: CustomWorld) {
  const contact = ensureCurrentContact(this);
  const accountSettings = new AccountSettingsPage(this.page);
  await accountSettings.navigate();
  await accountSettings.filterContacts(contact.fullName);
  await accountSettings.expectOnlyContact(contact);
});

When('I Open contact info page for an existing subscription contact', async function (this: CustomWorld) {
  const contact = ensureCurrentContact(this);
  const accountSettings = new AccountSettingsPage(this.page);
  await accountSettings.filterContacts(contact.fullName);
  await accountSettings.openContactInfoPage(contact.fullName);
});

When('I edit the subscription contact with new data', async function (this: CustomWorld) {
  ensureCurrentContact(this);
  const updatedContact = generateContactData(SecondContact);
  const oldInfoPage = new ContactInfoPage(this.page);
  const editPage = await oldInfoPage.openEditPage();
  await editPage.fillContactForm(updatedContact);
  await editPage.submitSave();
  const infoPage = new ContactInfoPage(this.page);
  await infoPage.waitForPageLoad();
  this.currentContact = updatedContact;
});

When('I delete an existing subscription contact', async function (this: CustomWorld) {
  const contact = ensureCurrentContact(this);
  const accountSettings = new AccountSettingsPage(this.page);
  await accountSettings.filterContacts(contact.fullName);
  await accountSettings.deletefirstContact();
});

Then('the subscription contact should not be present in the table', async function (this: CustomWorld) {
  const contact = ensureCurrentContact(this);
  const accountSettings = new AccountSettingsPage(this.page);
  await accountSettings.filterContacts(contact.fullName);
  await accountSettings.expectNoContacts();
  this.currentContact = undefined;
  this.currentContactID = undefined;
});

function ensureCurrentContact(world: CustomWorld): ContactData {
  if (!world.currentContact) {
    throw new Error('No subscription contact stored in world state');
  }
  return world.currentContact;
}

