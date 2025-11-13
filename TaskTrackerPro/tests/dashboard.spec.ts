import { test, expect } from '@playwright/test';

test('dashboard loads and shows lists', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page.getByText('My Lists')).toBeVisible();
  // Check for the "New list name" input
  await expect(page.getByPlaceholder('Make a new list')).toBeVisible();
  await expect(page.getByRole('button', { name: '+ Add List' })).toBeVisible();

});