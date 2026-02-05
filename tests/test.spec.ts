import { test, expect } from '../fixtures/base';
import {HEADERS} from '../constants/headers';

test('Verifying the addition of the Graph container', async ({ app }) => {
  const timestamp = Date.now();
  const processName = `Process_${timestamp}`;

  await app.sideMenuComponent.navigateToProcesses();
  await expect(app.page).toHaveTitle(HEADERS.manageProcesses);
  await app.clickCreateProcessButtonAndSwitch();

  await app.processDesignerPage.expectLoaded();
  await app.processDesignerPage.typeProcessName(processName);
  await app.processDesignerPage.clickOnProcessDesignerActionButton();
  await app.actionsSidePanelComponent.expectLoaded();
  await app.actionsSidePanelComponent.dragStartFlowToGraphPaper();
  await app.actionsSidePanelComponent.closeActionsSidePanel();
  await app.processDesignerPage.clickSaveButton();

  await app.processDesignerPage.verifyProcessName(processName);
  await app.processDesignerPage.verifyGraphContainerVisible();
});
