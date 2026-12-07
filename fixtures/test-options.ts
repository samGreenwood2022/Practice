// fixtures/test-options.ts
import { test as base } from '@playwright/test';
import { BasePage } from '../pages/base-page';
import { TradesourceHomePage } from '../pages/tradesource-home-page';
import { SearchResultsPage } from '../pages/search-results';
import { VortixHomePage } from '../pages/vortix-home-page';


// the types tell TypeScript what each fixture gives a test
type TestOptions = {
  basePage: BasePage;
  tradesourceHomePage: TradesourceHomePage;
  searchResultsPage: SearchResultsPage;
  vortixHomePage: VortixHomePage;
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
});

export { expect } from '@playwright/test';
