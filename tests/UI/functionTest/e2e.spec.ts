import { test, expect } from '@playwright/test';
import { config } from '../../../config/config';

const TEST_URL = config.targetqa.baseUrl;

test('Install Playwright and run the example', async ({ page }) => {
  await page.goto(TEST_URL);
  const heading = page.locator('#page-title')
  await expect(heading).toHaveText("Welcome to the practice store")
  const homeLink = page.locator('#nav-home');
  await expect(homeLink).toBeVisible();

  await expect(homeLink).toHaveAttribute('href', '#/home');
  await homeLink.click();

  const productLink = page.locator('#nav-products')
  await expect(productLink).toBeVisible();
  await expect(productLink).toHaveAttribute('href', '#/products');
  await productLink.click()

});
