// pages/base-page.ts
import { Page, Locator } from '@playwright/test';

// BasePage holds the locators and methods shared by every page in the app
// other page objects should extend this class, e.g. `class HomePage extends BasePage`
export class BasePage {
  readonly page: Page;
  readonly acceptCookiesButton: Locator;
  readonly closeModalButton: Locator;
  readonly signInButton: Locator;
  readonly signedInIcon: Locator;

  // ==========================================================================
  // LOCATORS
  // declared here as readonly properties, created from the page in the constructor
  // ==========================================================================
  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesButton = page.getByRole('button', { name: 'Accept all' });
    this.closeModalButton = page.getByRole('button', { name: 'Close dialog' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.signedInIcon = page.getByRole('button', { name: 'Open user menu' });
  }

  // ==========================================================================
  // METHODS
  // reusable actions, using the locators above
  // assertions belong in the spec files
  // ==========================================================================

  // Click accept cookies button
  async acceptCookies() {
    await this.acceptCookiesButton.click();
  }

  // Click close modal button
  async closeDialog() {
    await this.closeModalButton.click();
  }

  // navigate to Tradesource homepage
  async navigateToHomePage() {
    await this.page.goto('/');
  }

  // Click sign in button
  async clickSignInButton() {
    await this.signInButton.click();
  }
}
