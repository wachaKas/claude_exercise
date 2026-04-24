import { test, expect } from '@playwright/test';

const pages = [
  { path: '/',          heading: 'Overview' },
  { path: '/inventory', heading: 'Inventory' },
  { path: '/orders',    heading: 'Orders' },
  { path: '/spending',  heading: 'Finance' },
  { path: '/demand',    heading: 'Demand Forecast' },
  { path: '/reports',   heading: 'Performance Reports' },
  { path: '/restocking',heading: 'Restocking Recommendations' },
];

for (const { path, heading } of pages) {
  test(`${heading} page loads`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  });
}

test('nav links are all present', async ({ page }) => {
  await page.goto('/');
  const navLinks = ['Overview', 'Inventory', 'Orders', 'Finance', 'Demand Forecast', 'Reports', 'Restocking'];
  for (const label of navLinks) {
    await expect(page.getByRole('link', { name: label })).toBeVisible();
  }
});

test('clicking nav link navigates correctly', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Inventory' }).click();
  await expect(page).toHaveURL('/inventory');
  await expect(page.getByRole('heading', { name: 'Inventory' })).toBeVisible();
});
