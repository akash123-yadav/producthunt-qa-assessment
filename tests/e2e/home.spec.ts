import { test } from '@playwright/test';

test('Check title', async ({ page }) => {
  await page.goto('https://www.producthunt.com');

  console.log(await page.title());
});