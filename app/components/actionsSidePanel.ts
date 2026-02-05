import { expect } from '@playwright/test';
import { ProcessDesignerPage } from '../pages/processDesignerPage';

export class ActionsSidePanelComponent extends ProcessDesignerPage {
  private actionsPanel = this.page.locator('.ms-Panel-contentInner'); 
  private processesStartFlow = this.page.locator('[data-automation-id="pd-actions-11"]');
  private closeButton = this.page.locator('.ms-Panel-contentInner [data-icon-name="Cancel"]');

  async expectLoaded(): Promise<void> {
    await expect(this.actionsPanel).toBeVisible();
  }

  async dragStartFlowToGraphPaper(): Promise<void> {
    await this.processesStartFlow.waitFor({ state: 'visible' });
    await this.graphPaper.waitFor({ state: 'visible' });
    await this.processesStartFlow.dragTo(this.graphPaper);
  }

  async closeActionsSidePanel(): Promise<void> {
    await this.closeButton.click();
    await expect(this.actionsPanel).toBeHidden();
  }
}
