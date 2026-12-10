import { expect, test } from '@playwright/test';

// fa locale disabled 2026-12-10 (owner request): no switcher, /fa/* 404s.
// Re-enable by adding 'fa' back to i18n/routing.ts and restoring the
// fa tests below from git history.

test('no language switcher while fa is disabled', async ({ page }) => {
  await page.goto('/en/services');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('a[hreflang]')).toHaveCount(0);
});

test('article has no fa alternate while fa is disabled', async ({ page }) => {
  await page.goto('/en/blog/telegram-bot-for-sales');
  await expect(page.locator('a[hreflang=fa]')).toHaveCount(0);
});

test('fa and unsupported locale pages show a 404', async ({ page }) => {
  const r1 = await page.goto('/fa/nope');
  expect(r1?.status()).toBe(404);
  await expect(page.getByText('404')).toBeVisible();
  await page.goto('/de/about');
  await expect(page.getByText('404')).toBeVisible();
});
