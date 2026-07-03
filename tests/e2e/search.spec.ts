import { test, expect } from "@playwright/test";

test("Homepage renders successfully", async ({ page }) => {
  await page.goto("https://www.producthunt.com");

  await expect(page).toHaveURL(/producthunt\.com/);
});