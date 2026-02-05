import { PageHolder } from './abstractClasses';
import { SideMenuComponent } from './components/sideMenuComponent'
import { ProcessPage } from './pages/processPage';
import { ProcessDesignerPage } from './pages/processDesignerPage';
import { Page } from '@playwright/test';
import { ActionsSidePanelComponent } from './components/actionsSidePanel';

export class Application extends PageHolder {
  public sideMenuComponent: SideMenuComponent;
  public processPage: ProcessPage;
  public processDesignerPage: ProcessDesignerPage;
  public actionsSidePanelComponent: ActionsSidePanelComponent;

  constructor(page: Page) {
    super(page);
    this.sideMenuComponent = new SideMenuComponent(page);
    this.processPage = new ProcessPage(page);
    this.processDesignerPage = new ProcessDesignerPage(page);
    this.actionsSidePanelComponent = new ActionsSidePanelComponent(page);
  }

  public updatePage(newPage: Page): void {
    this.page = newPage;
    this.sideMenuComponent = new SideMenuComponent(newPage);
    this.processPage = new ProcessPage(newPage);
    this.processDesignerPage = new ProcessDesignerPage(newPage);
    this.actionsSidePanelComponent = new ActionsSidePanelComponent(newPage);
  }

  async clickCreateProcessButtonAndSwitch(): Promise<void> {
    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.processPage.clickCreateProcessButton()
    ]);
    
    await newPage.waitForLoadState('domcontentloaded');
    this.updatePage(newPage);
  }
}
