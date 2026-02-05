import { test as base } from '@playwright/test';
import { Application } from '../app/index';

const BASE_URL = process.env.BASE_URL;
const USER_NAME = process.env.USER_NAME;
const USER_PASSWORD = process.env.USER_PASSWORD;

const LOGIN_SELECTORS = {
  username: '[data-testid="login-username"]',
  password: '[data-testid="login-password"]',
  submit: '[data-testid="login-submit"]',
} as const;

export const test = base.extend<{ 
  app: Application;
}>({
  app: async ({ page, context }, use) => {
    await page.goto(BASE_URL!, { waitUntil: 'domcontentloaded' });

    const loginForm = page.locator(LOGIN_SELECTORS.username);
    await loginForm.waitFor({ state: 'visible', timeout: 5000 });
    
    await page.fill(LOGIN_SELECTORS.username, USER_NAME!);
    await page.fill(LOGIN_SELECTORS.password, USER_PASSWORD!);
    await page.click(LOGIN_SELECTORS.submit);
    
    await loginForm.waitFor({ state: 'hidden', timeout: 10000 });

    const app = new Application(page);
    await use(app);
    
    // Teardown
    const pages = context.pages();
    for (let i = pages.length - 1; i >= 0; i--) {
      try {
        if (!pages[i].isClosed()) {
          await pages[i].close();
        }
      } catch (error) {
        console.warn(`Error: ${i + 1}:`, error);
      }
    }
  },
});

export { expect } from '@playwright/test';
export type { Page } from '@playwright/test';
