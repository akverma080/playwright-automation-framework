import { test, expect } from '@playwright/test';

const TEST_URL = 'https://targetqa.com/lab/playwright-target-elements-by-role';

test('Target elements by role', async ({ page }) => {
  await page.goto(TEST_URL);
  const unsernameInput = page.getByRole('textbox', { name: 'Email' });
  await expect(unsernameInput).toBeVisible();
  const passwordInput = page.getByRole('textbox', { name: 'Password' });
  await expect(passwordInput).toBeVisible();
  const rememberMeCheckbox = page.getByRole('checkbox', { name: 'Remember me' });
  await expect(rememberMeCheckbox).toBeVisible();
  await unsernameInput.fill('qa@target.dev')

  await passwordInput.fill('Test@123')
  const signInButton = page.getByRole('button', { name: 'Sign in' });
  await expect(signInButton).toBeVisible();
  await signInButton.click();
  const welcomeMessage = page.getByRole('heading', { name: 'Welcome back, QA Tester' });
  await expect(welcomeMessage).toBeVisible();


})


