import { test, expect } from '@playwright/test';

test.describe('First tests', () => {
  // test 01: Navigate to manufacturer page
  test('navigate to manufacturer page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page).toHaveURL(/\/en\/gb\/manufacturer\/vortix\/vtxA1B2C3D4E5F6G7H8\/overview/);
  });

  // test 02: Assert h1 header is correct
  test('assert h1 header is correct', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page.getByRole('heading', { name: 'Vortix' })).toBeVisible();
  });

  // test 03: Assert the h1 header paragraph is correct
  test('assert the h1 header paragraph is correct', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page.getByTestId('manufacturer-tagline')).toBeVisible();
    await expect(page.getByTestId('manufacturer-tagline')).toHaveText('Commercial cleaning equipment, built for daily use');
  });

  // test 04: Assert the manufacturer telephone number is correct
  test('assert the manufacturer telephone number is correct', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page.getByTestId('manufacturer-phone')).toBeVisible();
    await expect(page.getByTestId('manufacturer-phone')).toHaveText('08001234567');
    await expect(page.getByTestId('manufacturer-phone')).toHaveAttribute('href', 'tel:08001234567'); 
    await expect(page.getByTestId('manufacturer-phone')).toHaveAttribute('title', 'Call Vortix');
  });

  // test 05: Assert the manufacturer website link is correct
  test('assert the manufacturer website link is correct', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page.getByRole('link', { name: 'Website' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Website' })).toHaveAttribute('href', 'https://www.vortix-commercial.example/overview');
    await expect(page.getByRole('link', { name: 'Website' })).toHaveAttribute('title', 'Visit https://www.vortix-commercial.example/overview');
    await expect(page.getByRole('link', { name: 'Website' })).toHaveText('Website');
    await expect(page.getByRole('link', { name: 'Website' })).toHaveAttribute('target', '_blank');
  });

  // test 06: Assert the mcontact manufacturer button is correct
  test('assert the mcontact manufacturer button is correct', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).click();
    await page.getByRole('textbox', { name: 'Search products or' }).fill('vortix');
    await page.getByRole('textbox', { name: 'Search products or' }).press('Enter');
    await page.getByTestId('tab-manufacturers').click();
    await page.getByTestId('result-tile').click();
    await expect(page.getByRole('button', { name: 'Contact manufacturer' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Contact manufacturer' })).toHaveText('Contact manufacturer');
    await page.getByRole('button', { name: 'Contact manufacturer' }).click();
    await expect(page.getByRole('dialog', { name: 'Sign in required' })).toBeVisible();
    
  });
});
