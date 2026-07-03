import { test, expect } from "@playwright/test";

test("Collections page opens", async ({ page }) => {
  await page.goto("https://www.producthunt.com/collections");

  await expect(page).toHaveURL(/collections/);
});