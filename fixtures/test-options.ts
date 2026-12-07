// fixtures/test-options.ts
import { test as base } from '@playwright/test';
import { BasePage } from '../pages/base-page';
import { TradesourceHomePage } from '../pages/tradesource-home-page';
import { SearchResultsPage } from '../pages/search-results';
import { VortixHomePage } from '../pages/vortix-home-page';
import { SignInPage } from '../pages/sign-in-page';

// the types tell TypeScript what each fixture gives a test
type TestOptions = {
  basePage: BasePage;
  tradesourceHomePage: TradesourceHomePage;
  searchResultsPage: SearchResultsPage;
  vortixHomePage: VortixHomePage;
  signInPage: SignInPage;
  acceptCookies: void;
  closeDialog: void;
};

// specs import `test` and `expect` from this file instead of '@playwright/test'
export const test = base.extend<TestOptions>({
  // ==========================================================================
  // PAGE OBJECTS
  // each test that asks for one gets its own fresh instance, built from its page
  // ==========================================================================
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },
  tradesourceHomePage: async ({ page }, use) => {
    const tradesourceHomePage = new TradesourceHomePage(page);
    await use(tradesourceHomePage);
  },
  searchResultsPage: async ({ page }, use) => {
    const searchResultsPage = new SearchResultsPage(page);
    await use(searchResultsPage);
  },
  vortixHomePage: async ({ page }, use) => {
    const vortixHomePage = new VortixHomePage(page);
    await use(vortixHomePage);
  },
  signInPage: async ({ page }, use) => {
    const signInPage = new SignInPage(page);
    await use(signInPage);
  }, 
  // accept the cookie banner whenever it appears
  acceptCookies: [
    async ({ page }, use) => {
      await page.addLocatorHandler(page.getByRole('button', { name: 'Accept all' }), async (button) => {
        await button.click();
      });
      await use();
    },
    { auto: true },
  ],
  // close the new feature popup whenever it appears
  closeDialog: [
    async ({ page }, use) => {
      await page.addLocatorHandler(
        page.getByRole('dialog', { name: 'Discover TradeSource Insights' }),
        async (dialog) => {
          await dialog.getByRole('button', { name: 'Close dialog' }).click();
        },
      );
      await use();
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
