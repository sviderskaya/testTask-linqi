import { expect } from '@playwright/test';
import { Component } from '../abstractClasses';

export class SideMenuComponent extends Component {
  private navigationMenu = this.page.locator('[data-automation-id="mainNavigation"]'); 
  private processesTab = this.page.locator('[data-testid="mainNav-Prozess-Dashboard"]');

  async expectLoaded(): Promise<void> {
    await expect(this.navigationMenu).toBeVisible();
  }

  async navigateToProcesses(): Promise<void> {
    await this.processesTab.click();
  }
}
