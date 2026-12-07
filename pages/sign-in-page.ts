// pages/sign-in-page.ts
import { Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

// SignInPage class representing the sign-in page and its elements and actions
export class SignInPage extends BasePage {
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly nextButton: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    super(page);
    // ==========================================================================
    // LOCATORS
    // declared here as readonly properties, created from the page in the constructor
    // ==========================================================================
    this.emailField = page.getByRole('textbox', { name: 'Email address' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
  }
  // ==========================================================================
  // METHODS
  // reusable actions, using the locators above
  // assertions belong in the spec files
  // ==========================================================================
  // Enter email address
  async enterEmail(email: string) {
    await this.emailField.click();
    await this.emailField.fill(email);
  }

  // Enter password
  async enterPassword(password: string) {
    await this.passwordField.click();
    await this.passwordField.fill(password);
  }

  // Click next button
  async clickNext() {
    await this.nextButton.click();
  }

  // Click sign in button
  async clickSignIn() {
    await this.signInButton.click();
  }

  // sign in with the credentials from .env, failing early if they are missing
  async signIn() {
    const { EMAIL, PASSWORD } = process.env;
    if (!EMAIL || !PASSWORD) {
      throw new Error('EMAIL and PASSWORD must be set in .env');
    }
    await this.emailField.fill(EMAIL);
    await this.nextButton.click();
    await this.passwordField.fill(PASSWORD);
    await this.signInButton.click();
  }
}
