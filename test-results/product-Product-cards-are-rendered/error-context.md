# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product.spec.ts >> Product cards are rendered
- Location: tests\e2e\product.spec.ts:3:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Expected pattern: /Product Hunt/i
Received string:  "www.producthunt.comPerforming security verificationThis website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.Verification successful. Waiting for www.producthunt.com to respondRay ID: a152c22d1a9ea77ePerformance and Security by CloudflarePrivacy"
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('body')
    13 × locator resolved to <body>…</body>
       - unexpected value "www.producthunt.comPerforming security verificationThis website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.Verification successful. Waiting for www.producthunt.com to respondRay ID: a152c22d1a9ea77ePerformance and Security by CloudflarePrivacy"

```

```yaml
- main:
  - img "Icon for www.producthunt.com"
  - heading "www.producthunt.com" [level=1]
  - heading "Performing security verification" [level=2]
  - paragraph: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
- contentinfo:
  - text: "Ray ID:"
  - code: a152c22d1a9ea77e
  - text: Performance and Security by
  - link "Cloudflare":
    - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
  - link "Privacy":
    - /url: https://www.cloudflare.com/privacypolicy/
```

# Test source

```ts
  1 | import { test, expect } from "@playwright/test";
  2 | 
  3 | test("Product cards are rendered", async ({ page }) => {
  4 |   await page.goto("https://www.producthunt.com");
  5 | 
> 6 |   await expect(page.locator("body")).toContainText(/Product Hunt/i);
    |                                      ^ Error: expect(locator).toContainText(expected) failed
  7 | });
```