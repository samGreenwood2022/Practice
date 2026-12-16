import { test, expect } from '../fixtures/test-options';

test.describe('First tests', () => {
  // test 01: Navigate to manufacturer page
  test.beforeEach('navigate to manufacturer page', async ({ page, basePage, tradesourceHomePage, searchResultsPage }) => {
    await basePage.navigateToHomePage();
    // await basePage.acceptCookies();
    // await basePage.closeDialog();
    await tradesourceHomePage.enterSearchText('vortix');
    await searchResultsPage.clickManufacturerTab();
    await searchResultsPage.clickResultTile();
    await expect(page).toHaveURL(/\/en\/gb\/manufacturer\/vortix\/vtxA1B2C3D4E5F6G7H8\/overview/);
  });
  // test 02: Assert h1 header is correct
  // note:tests 02-05 run signed in, using the saved session from tests/auth.setup.ts (see playwright.config.ts)
  test('assert h1 header is correct', async ({ page, vortixHomePage }) => {
    // Navigation steps removed as they are handled by beforeEach
    await expect(vortixHomePage.h1Heading).toBeVisible();
    await expect(vortixHomePage.h1Heading).toHaveText('Vortix');
  });

  // test 03: Assert the h1 header paragraph is correct
  test('assert the h1 header paragraph is correct', async ({ page, vortixHomePage }) => {
    // Navigation steps removed as they are handled by beforeEach
    await expect(vortixHomePage.h1Paragraph).toBeVisible();
    await expect(vortixHomePage.h1Paragraph).toHaveText('Commercial cleaning equipment, built for daily use');
  });

  // test 04: Assert the manufacturer telephone number is correct
  test('assert the manufacturer telephone number is correct', async ({ page, vortixHomePage }) => {
    // Navigation steps removed as they are handled by beforeEach
    await expect(vortixHomePage.manufacturerPhoneNumber).toBeVisible();
    await expect(vortixHomePage.manufacturerPhoneNumber).toHaveText('08001234567');
    await expect(vortixHomePage.manufacturerPhoneNumber).toHaveAttribute('href', 'tel:08001234567');
    await expect(vortixHomePage.manufacturerPhoneNumber).toHaveAttribute('title', 'Call Vortix');
  });

  // test 05: Assert the manufacturer website link is correct
  test('assert the manufacturer website link is correct', async ({ page, vortixHomePage }) => {
    // Navigation steps removed as they are handled by beforeEach
    await expect(vortixHomePage.websiteLink).toBeVisible();
    await expect(vortixHomePage.websiteLink).toHaveAttribute('href', 'https://www.vortix-commercial.example/overview');
    await expect(vortixHomePage.websiteLink).toHaveAttribute('title', 'Visit https://www.vortix-commercial.example/overview');
    await expect(vortixHomePage.websiteLink).toHaveText('Website');
    await expect(vortixHomePage.websiteLink).toHaveAttribute('target', '_blank');
  });

  // tests 06-07 check the sign-in-required dialog and the sign-in button, so they must start signed out
  test.describe('signed out', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    // test 06: Assert the contact manufacturer button is correct
    test('assert the contact manufacturer button is correct', async ({ page, vortixHomePage }) => {
      // Navigation steps removed as they are handled by beforeEach
      await expect(vortixHomePage.contactmanufacturerButton).toBeVisible();
      await expect(vortixHomePage.contactmanufacturerButton).toHaveText('Contact manufacturer');
      await vortixHomePage.clickContactManufacturerButton();
      await expect(vortixHomePage.signInRequiredDialog).toBeVisible();
    });

    // test 07: Assert the sign-in process is working correctly
    test('assert the sign-in process is working correctly', async ({ page, basePage, signInPage }) => {
      // Navigation steps removed as they are handled by beforeEach
      const originalUrl = page.url();
      await basePage.clickSignInButton();
      await signInPage.signIn();
      await expect(page).toHaveURL(originalUrl);
      await expect(basePage.signedInIcon).toBeVisible();
    });
  });
});
