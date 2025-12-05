import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { SidebarMenu } from '../pages/sidebar-menu';

const WIDTH_DIFFERENCE_TRESHOLD = 40;
let sidebarInitialWidth: number;
let sidebarCollapsedWidth: number;
let sidebarExpandedWidth: number;

Then('all sidebar menu items should be visible and clickable', async function (this: CustomWorld) {
  const sidebarMenu = new SidebarMenu(this.page);
  await sidebarMenu.verifyMenuStructure();
});

When('I click on the {string} sidebar sub item {string}', async function (this: CustomWorld, sectionName: string, subItemName: string) {
    const sidebarMenu = new SidebarMenu(this.page);
    await sidebarMenu.clickToSubItem(sectionName, subItemName);
  },
);

When('I click on the {string} sidebar link', async function (this: CustomWorld, sectionName: string) {
  const sidebarMenu = new SidebarMenu(this.page);
  await sidebarMenu.clickToSection(sectionName);
});

Then('the page URL should contain {string}', async function (this: CustomWorld, pathFragment: string) {
  const sidebarMenu = new SidebarMenu(this.page);
  await sidebarMenu.expectCurrentURLContains(pathFragment);
});

When('I collapse the sidebar menu', async function (this: CustomWorld) {
  const sidebarMenu = new SidebarMenu(this.page);
  sidebarInitialWidth = await sidebarMenu.getSidebarWidth();
  await sidebarMenu.clickToggleButton();
});

Then('the sidebar width should decrease', async function (this: CustomWorld) {
  const sidebarMenu = new SidebarMenu(this.page);
  sidebarCollapsedWidth = await sidebarMenu.getSidebarWidth();
  expect(sidebarCollapsedWidth).toBeLessThan(sidebarInitialWidth - WIDTH_DIFFERENCE_TRESHOLD);
  
});

When('I expand the sidebar menu', async function (this: CustomWorld) {
  const sidebarMenu = new SidebarMenu(this.page);
  await sidebarMenu.clickToggleButton();
});

Then('the sidebar width should be close to the original', async function (this: CustomWorld) {
    const sidebarMenu = new SidebarMenu(this.page);
    sidebarExpandedWidth = await sidebarMenu.getSidebarWidth();
    expect(sidebarExpandedWidth).toBeGreaterThan(sidebarCollapsedWidth + WIDTH_DIFFERENCE_TRESHOLD);
    expect(Math.abs(sidebarExpandedWidth - sidebarInitialWidth)).toBeLessThan(5);
  },
);

