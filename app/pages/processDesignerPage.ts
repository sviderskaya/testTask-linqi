import { expect } from '@playwright/test';
import { Component } from '../abstractClasses';

export class ProcessDesignerPage extends Component {
  private enterProcessNameInput = this.page.locator('[data-automation-id="txt-processName"]'); 
  private actionButton = this.page.locator('[data-automation-id="pdActions-click"]');
  public graphPaper = this.page.locator('.linqi-graph-paper');
  private saveButton = this.page.locator('[data-automation-id="pdSave"]');
  private graphConatiner = this.page.locator('.linqi-graph-nodeContainer');

  async expectLoaded(): Promise<void> {
    await expect(this.enterProcessNameInput).toBeVisible();
  }

  async typeProcessName(processName: string): Promise<void> {
    await this.enterProcessNameInput.fill(processName);
  }

  async clickOnProcessDesignerActionButton(): Promise<void> {
    await this.actionButton.click();
  }

  async clickSaveButton(): Promise<void> {
    await this.saveButton.click();
  }

  async verifyGraphContainerVisible(): Promise<void> {
    await expect(this.graphConatiner).toBeVisible();
  }

  async verifyProcessName(expectedName: string): Promise<void> {
    const actualName = await this.enterProcessNameInput.inputValue();
    expect(actualName).toBe(expectedName);
  }
}
