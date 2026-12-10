import { expect, test } from '@playwright/test';

test('about page renders', async ({ page }) => {
  await page.goto('/en/about');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('About');
});

test('English resume downloads a PDF', async ({ page }) => {
  await page.goto('/en/resume');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('resume-download').click()]);
  expect(download.suggestedFilename()).toBe('amin-maghrebi-resume-en.pdf');
});

test('Persian resume page returns 404 while fa is disabled', async ({ page }) => {
  const res = await page.goto('/fa/resume');
  expect(res?.status()).toBe(404);
});
