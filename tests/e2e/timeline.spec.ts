import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('timeline：交替与倒序布局', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.locator('.u-timeline--alternate').scrollIntoViewIfNeeded();
  await expect(page.locator('.u-timeline--alternate')).toBeVisible();
  await captureStep(page, testInfo, '02-alternate');

  expect(errors).toEqual([]);
});
