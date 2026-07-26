import { expect, type Page } from '@playwright/test';
import { loginSelectors } from './pageSelectors';

export async function login(
  page: Page,
  username: string = 'standard_user',
  password: string = 'secret_sauce'
): Promise<void> {
  const loginPage = loginSelectors(page);

  await page.goto('https://www.saucedemo.com/');

  await loginPage.usernameField.fill(username);
  await loginPage.passwordField.fill(password);
  await loginPage.loginButton.click();

  await expect(loginPage.afterLoginTitle).toHaveText('Products');
}