import { expect, test } from '@playwright/test';

const demoFile = {
  name: 'sample.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from('Sample document for upload flow')
};

test.describe('Product qualification flows', () => {
  test('authenticates, prepares upload and creates checkout session', async ({ page }) => {
    await page.goto('/');

    await page.click('[data-testid="login-submit"]');
    await expect(page.locator('[data-testid="login-status"]')).toContainText('Signed in as');

    const uploadButton = page.locator('[data-testid="upload-submit"]');
    await expect(uploadButton).toBeEnabled();

    await page.setInputFiles('[data-testid="upload-input"]', demoFile);
    await page.click('[data-testid="upload-submit"]');
    await expect(page.locator('[data-testid="upload-status"]')).toContainText('Upload URL ready');

    const checkoutButton = page.locator('[data-testid="checkout-submit"]');
    await expect(checkoutButton).toBeEnabled();
    await page.click('[data-testid="checkout-submit"]');
    await expect(page.locator('[data-testid="checkout-status"]')).toContainText('Checkout ready');
  });
});
