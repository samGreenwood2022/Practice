import { test as base } from '@playwright/test';
import { BasePage } from '../pages/base-page';
import { TradesourceHomePage } from '../pages/tradesource-home-page';

type TestOptions = {
  basePage: BasePage;
  tradesourceHomePage: TradesourceHomePage;
};

export const test = base.extend<TestOptions>({
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },
  tradesourceHomePage: async ({ page }, use) => {
    const tradesourceHomePage = new TradesourceHomePage(page);
    await use(tradesourceHomePage);
  },
});

