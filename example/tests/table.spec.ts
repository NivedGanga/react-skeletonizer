import { test, expect } from '@playwright/test';

test('table skeleton has correct spacing', async ({ page }) => {
  await page.goto('/');
  
  // Locate the API Reference table
  const table = page.locator('.api-table');
  await expect(table).toBeVisible();

  // Check the first row's first cell (loading state)
  const firstCell = table.locator('tbody tr').first().locator('td').first();
  const skeleton = firstCell.locator('.rs-skeleton-text-wrapper');
  
  // Assert presence of skeleton
  await expect(skeleton).toBeVisible();

  // Check height of the row/cell
  const box = await firstCell.boundingBox();
  console.log(`Cell height: ${box?.height}px`);
  
  // Ideally, cell height should be compact (e.g. ~40-50px with padding)
  // If "extra spacing" exists, it might be much larger.
  // Standard padding 0.75rem (12px) * 2 + line-height (0.875rem/14px) = ~38px + borders
  // Let's assert it's reasonable (< 60px)
  expect(box?.height).toBeLessThan(60);
  
  // Also check width behavior?
});
