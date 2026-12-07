// pages/tradesource-home-page.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

// TradeSourceHomePage is the page object for the TradeSource home page
export class TradesourceHomePage extends BasePage {
  readonly searchField: Locator;
  
  constructor(page: Page) {
    super(page);

    // ==========================================================================
    // LOCATORS
    // declared here as readonly properties, created from the page in the constructor
    // ==========================================================================
    this.searchField = page.getByRole('textbox', { name: 'Search' });
  }

  // ==========================================================================
  // METHODS
  // reusable actions, using the locators above
  // assertions belong in the spec files
  // ==========================================================================
  // Enter text into the search field
  async enterSearchText(text: string) {
    await this.searchField.click();
    await this.searchField.fill(text);
    await this.searchField.press('Enter');
  }
}
