import { expect, test } from '@playwright/test';

const paths = ['', '/about', '/services', '/portfolio', '/blog', '/resume', '/contact'];

// fa locale disabled 2026-12-10: only the en loop runs, and no fa
// alternate is emitted. Re-enable by adding 'fa' back to i18n/routing.ts.
for (const locale of ['en']) {
  for (const p of paths) {
    test(`seo tags on /${locale}${p}`, async ({ page }) => {
      await page.goto(`/${locale}${p}`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://www.maghrebi.tech/${locale}${p}`);
      await expect(page.locator('link[rel=alternate][hreflang=fa]')).toHaveCount(0);
      await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', `https://www.maghrebi.tech/en${p}`);
      await expect(page.locator('link[rel=alternate][hreflang=x-default]')).toHaveAttribute('href', `https://www.maghrebi.tech/en${p}`);
      expect((await page.title()).length).toBeGreaterThan(2);
    });
  }
}
