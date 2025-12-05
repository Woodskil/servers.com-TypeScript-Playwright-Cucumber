import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { SIDEBAR_MENU, SidebarSection, SidebarSubItem } from '../support/sidebar-menu-items';

export class SidebarMenu extends BasePage {

  private readonly menuRoot = this.page.locator('ul.mw1aoap');
  private readonly toggleButton = this.page.locator('button[role="button"][data-tooltip-id]').first();
  
  private readonly section = (sectionName: string) => 
    this.menuRoot.locator(`//li[.//span[text()="${sectionName}"]]`);
  private readonly sectionLink = (sectionName: string) =>
    this.section(sectionName).locator('//a[not(ancestor::ul[ancestor::li])]');
  private readonly subItemLink = (sectionName: string, subItemLabel: string) =>
    this.section(sectionName).locator(`//ul//a[.="${subItemLabel}"]`);

  constructor(page: Page) {
    super(page);
  }

  async verifyMenuStructure(structure: SidebarSection[] = SIDEBAR_MENU): Promise<void> {
    await expect(this.menuRoot, 'Sidebar menu should be visible').toBeVisible();
    for (const section of structure) {
      await this.verifySection(section);
    }
  }

  private async verifySection(section: SidebarSection): Promise<void> {
    const header = this.section(section.label);
    await expect(header, `Section "${section.label}" header should be visible`).toBeVisible();
    if (section.subItems?.length) {
      await header.click();
      for (const subItem of section.subItems) {
        await this.verifyMenuItemLink(this.subItemLink(section.label, subItem.label), subItem.hrefContains);
      }
    } else {
      await this.verifyMenuItemLink(this.sectionLink(section.label), section.hrefContains ?? '');
    }
  }

  private async verifyMenuItemLink(link: Locator, value: string): Promise<void> {
    await expect(link, `"${value}" should be visible`).toBeVisible();
    await link.click({ trial: true });
    const href = await link.getAttribute('href');
    expect(href ?? '', `Link should "${value}", received "${href ?? 'undefined'}"`).toContain(value);
  }

  async clickToSubItem(sectionName: string, subItemLabel: string): Promise<void> {
    await this.section(sectionName).click();
    await this.subItemLink(sectionName, subItemLabel).click();
  }

  async clickToSection(sectionName: string): Promise<void> {
    await this.sectionLink(sectionName).click();
  }

  async clickToggleButton(): Promise<void> {
    await this.toggleButton.click();
  }

  async getSidebarWidth(): Promise<number> {
    const box = await this.menuRoot.boundingBox();
    return box?.width ?? 0;
  }

  async expectCurrentURLContains(path: string): Promise<void> {
    await this.page.waitForURL(new RegExp(path), { timeout: 30000 });
    expect(this.page.url()).toContain(path);
  }
}

