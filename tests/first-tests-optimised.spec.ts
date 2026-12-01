import { test, expect } from '@playwright/test';

test.describe('First tests', () => {
  // test 01: Navigate to manufacturer page
  test.beforeEach('navigate to manufacturer page', async ({ page }) => {
    const searchField = page.getByRole('textbox', { name: 'Search products or' });

    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await searchField.click();
    await searchField.fill('vortix');
    await searchField.press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page).toHaveURL(/\/en\/gb\/manufacturer\/vortix\/vtxA1B2C3D4E5F6G7H8\/overview/);
  });

  // test 02: Assert h1 header is correct
  test('assert h1 header is correct', async ({ page }) => {
    // Navigation steps removed as they are handled by beforeEach
    const heading = page.getByRole('heading', { name: 'Vortix' });

    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Vortix');
  });

  // test 03: Assert the h1 header paragraph is correct
  test('assert the h1 header paragraph is correct', async ({ page }) => {
    // Navigation steps removed as they are handled by beforeEach
    const headingParagraph = page.getByTestId('manufacturer-tagline');

    await expect(headingParagraph).toBeVisible();
    await expect(headingParagraph).toHaveText('Commercial cleaning equipment, built for daily use');
  });

  // test 04: Assert the manufacturer telephone number is correct
  test('assert the manufacturer telephone number is correct', async ({ page }) => {
    // Navigation steps removed as they are handled by beforeEach
    const manufacturerPhone = page.getByTestId('manufacturer-phone');

    await expect(manufacturerPhone).toBeVisible();
    await expect(manufacturerPhone).toHaveText('08001234567');
    await expect(manufacturerPhone).toHaveAttribute('href', 'tel:08001234567');
    await expect(manufacturerPhone).toHaveAttribute('title', 'Call Vortix');
  });

  // test 05: Assert the manufacturer website link is correct
  test('assert the manufacturer website link is correct', async ({ page }) => {
    // Navigation steps removed as they are handled by beforeEach
    const websiteLink = page.getByRole('link', { name: 'Website' });

    await expect(websiteLink).toBeVisible();
    await expect(websiteLink).toHaveAttribute('href', 'https://www.vortix-commercial.example/overview');
    await expect(websiteLink).toHaveAttribute('title', 'Visit https://www.vortix-commercial.example/overview');
    await expect(websiteLink).toHaveText('Website');
    await expect(websiteLink).toHaveAttribute('target', '_blank');
  });

  // test 06: Assert the mcontact manufacturer button is correct
  test('assert the mcontact manufacturer button is correct', async ({ page }) => {
    // Navigation steps removed as they are handled by beforeEach
    const contactManufacturerButton = page.getByRole('button', { name: 'Contact manufacturer' });
    
    await expect(contactManufacturerButton).toBeVisible();
    await expect(contactManufacturerButton).toHaveText('Contact manufacturer');
    await contactManufacturerButton.click();
    await expect(page.getByRole('dialog', { name: 'Sign in required' })).toBeVisible();
  });
});
