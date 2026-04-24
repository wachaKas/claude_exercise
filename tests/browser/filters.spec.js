import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('filter bar is visible on overview', async ({ page }) => {
  await expect(page.getByText('Time Period')).toBeVisible();
  await expect(page.getByText('Location')).toBeVisible();
  await expect(page.getByText('Category')).toBeVisible();
  await expect(page.getByText('Order Status')).toBeVisible();
});

test('reset button is disabled when no filters active', async ({ page }) => {
  await expect(page.getByRole('button', { name: /reset/i })).toBeDisabled();
});

test('reset button enables after selecting a filter', async ({ page }) => {
  await page.selectOption('select', { label: 'January' });
  await expect(page.getByRole('button', { name: /reset/i })).toBeEnabled();
});

test('reset button clears filters', async ({ page }) => {
  await page.locator('select').first().selectOption({ label: 'January' });
  await page.getByRole('button', { name: /reset/i }).click();
  await expect(page.getByRole('button', { name: /reset/i })).toBeDisabled();
});

test('location filter shows correct options', async ({ page }) => {
  const locationSelect = page.locator('select').nth(1);
  await expect(locationSelect.getByText('San Francisco')).toBeAttached();
  await expect(locationSelect.getByText('London')).toBeAttached();
  await expect(locationSelect.getByText('Tokyo')).toBeAttached();
});

test('category filter shows all categories including Power Supplies', async ({ page }) => {
  const categorySelect = page.locator('select').nth(2);
  for (const cat of ['Circuit Boards', 'Sensors', 'Actuators', 'Controllers', 'Power Supplies']) {
    await expect(categorySelect.getByText(cat)).toBeAttached();
  }
});
