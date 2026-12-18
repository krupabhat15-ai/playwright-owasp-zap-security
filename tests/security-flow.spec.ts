import { test, expect } from '@playwright/test';

test('User login and profile journey proxied through OWASP ZAP', async ({ page }) => {
  // 1. Visit login page
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Demo Portal');

  // 2. Submit login form (ZAP captures POST request & parameters)
  await page.fill('input[name="username"]', 'alice');
  await page.fill('input[name="password"]', 'Password123!');
  await page.click('button[type="submit"]');

  // 3. Navigate to authenticated API endpoint (ZAP captures GET API route)
  await page.click('a');
  await expect(page.locator('body')).toContainText('alice');
});
