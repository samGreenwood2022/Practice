// pages/search-results.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

// SearchResultsPage holds the locators and methods specific to the search results page
export class SearchResultsPage extends BasePage {
  readonly manufacturerTab: Locator;
  readonly resultTile: Locator;

  constructor(page: Page) {
    super(page);
    // ==========================================================================
    // LOCATORS
    // declared here as readonly properties, created from the page in the constructor
    // ==========================================================================
    this.manufacturerTab = page.getByTestId('tab-manufacturers');
    this.resultTile = page.getByTestId('result-tile');
  }

  // ==========================================================================
  // METHODS
  // reusable actions, using the locators above
  // assertions belong in the spec files
  // ==========================================================================
  
  // click on the manufacturer tab
  async clickManufacturerTab() {
    await this.manufacturerTab.click();
  }
  
  // click on a result tile
  async clickResultTile() {
    await this.resultTile.click();
  }

}
