// pages/search-results.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

// SearchResultsPage holds the locators and methods specific to the search results page
export class SearchResultsPage extends BasePage {
  readonly resultTile: Locator;

  constructor(page: Page) {
    super(page);
    this.resultTile = page.getByTestId('result-tile');
  }
}