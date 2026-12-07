// pages/vortix-home-page.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

// VortixHomePage holds the locators and methods specific to the Vortix homepage
export class VortixHomePage extends BasePage {
  readonly h1Heading: Locator;
  readonly h1Paragraph: Locator;
  readonly manufacturerPhoneNumber: Locator;
  readonly websiteLink: Locator;
  readonly contactmanufacturerButton: Locator;
  readonly signInRequiredDialog: Locator;

  constructor(page: Page) {
    super(page);
    // ==========================================================================
    // LOCATORS
    // declared here as readonly properties, created from the page in the constructor
    // ==========================================================================
    this.h1Heading = page.getByRole('heading', { name: 'Vortix' });
    this.h1Paragraph = page.getByTestId('manufacturer-tagline');
    this.manufacturerPhoneNumber = page.getByTestId('manufacturer-phone');
    this.websiteLink = page.getByRole('link', { name: 'Website' });
    this.contactmanufacturerButton = page.getByRole('button', { name: 'Contact manufacturer' });
    this.signInRequiredDialog = page.getByRole('dialog', { name: 'Sign in required' });
  }

  // ==========================================================================
  // METHODS
  // reusable actions, using the locators above
  // assertions belong in the spec files
  // ==========================================================================

  // click on the contact manufacturer button
  async clickContactManufacturerButton() {
    await this.contactmanufacturerButton.click();
  }
}