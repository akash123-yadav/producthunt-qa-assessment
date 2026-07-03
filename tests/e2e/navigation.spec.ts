import { test, expect } from "@playwright/test";

test("Homepage loads and displays main content", async ({ page }) => {
  await page.goto("https://www.producthunt.com");

  await expect(page).toHaveTitle(/Product Hunt/i);
  await expect(page.locator("body")).toBeVisible();
});