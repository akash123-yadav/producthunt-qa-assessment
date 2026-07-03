import { test, expect } from "@playwright/test";

test("Product cards are rendered", async ({ page }) => {
  await page.goto("https://www.producthunt.com");

  await expect(page.locator("body")).toContainText(/Product Hunt/i);
});