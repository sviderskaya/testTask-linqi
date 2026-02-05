import { expect, Page } from '@playwright/test';
import { Component } from '../abstractClasses';

export class ProcessPage extends Component {
  private processHeader = this.page.locator('[class*="tableHeaderHeading"]'); 
  private createProcessButton = this.page.locator('[data-automation-id="processList-addProcess-click"]');

  async expectLoaded(): Promise<void> {
    await expect(this.processHeader).toBeVisible();
  }

  async clickCreateProcessButton(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.createProcessButton.click()
    ]);
    
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }
}
