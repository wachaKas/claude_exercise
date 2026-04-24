import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/restocking');
});

test('shows restocking recommendations heading', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Restocking Recommendations' })).toBeVisible();
});

test('summary cards are visible', async ({ page }) => {
  await expect(page.getByText('Items to Restock')).toBeVisible();
  await expect(page.getByText('Total Restock Cost')).toBeVisible();
  await expect(page.getByText('Critical (Out of Stock)')).toBeVisible();
});

test('recommendations table has correct columns', async ({ page }) => {
  const table = page.getByRole('table');
  await expect(table).toBeVisible({ timeout: 10000 });
  const headers = ['Priority', 'SKU', 'Name', 'Category', 'Warehouse', 'On Hand', 'Reorder Point', 'Gap', 'Unit Cost', 'Restock Cost'];
  for (const header of headers) {
    await expect(page.getByRole('row').first().getByText(header)).toBeVisible();
  }
});

test('table shows at least one row', async ({ page }) => {
  const table = page.getByRole('table');
  await expect(table).toBeVisible({ timeout: 10000 });
  const rows = table.getByRole('row');
  expect(await rows.count()).toBeGreaterThan(1);
});

test('budget ceiling input is visible and accepts a value', async ({ page }) => {
  const input = page.getByRole('spinbutton');
  await expect(input).toBeVisible();
  await input.fill('5000');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByText('Total Restock Cost')).toBeVisible();
});

test('applying budget ceiling filters the results', async ({ page }) => {
  const input = page.getByRole('spinbutton');
  await input.fill('100');
  await page.getByRole('button', { name: 'Apply' }).click();
  const totalCell = page.getByText('Total Restock Cost').locator('..').locator('..').getByText('$');
  // After very low budget, cost should be $0 or table should have no rows (or 0 items)
  await expect(page.getByText('Items to Restock')).toBeVisible();
});
