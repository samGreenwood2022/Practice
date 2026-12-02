import { test as base } from '@playwright/test';
import { BasePage } from '../pages/base-page';

type TestOptions = {
  basePage: BasePage;
};

export const test = base.extend<TestOptions>({
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },
});

