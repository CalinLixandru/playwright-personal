import { test, expect } from '@playwright/test';
import { loginSelectors } from './support/pageSelectors';

test('login with invalid credentials', async ({ page }) => {
  const loginPage = loginSelectors(page);
  await page.goto('https://www.saucedemo.com/');
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Swag Labs");
  await expect(loginPage.usernameField).toBeVisible()

  await loginPage.usernameField.fill("wrongUsername");
  await loginPage.passwordField.fill("wrongPassword");

  await loginPage.loginButton.click();

  await expect(loginPage.errorMessage).toContainText('Epic sadface');
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
});
test('login with empty fields', async ({ page }) => {
  const loginPage = loginSelectors(page);
  await page.goto('https://www.saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Swag Labs");

  await loginPage.loginButton.click();

  await expect(loginPage.errorMessage).toContainText('Username is required');

  await loginPage.usernameField.fill('standard_user');
  await loginPage.loginButton.click();

  await expect(loginPage.errorMessage).toContainText('Password is required');

})
test('login with corect credentials', async ({ page }) => {
  const loginPage = loginSelectors(page);
  await page.goto('https://www.saucedemo.com/');
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Swag Labs");
  await loginPage.usernameField.fill('standard_user');
  await loginPage.passwordField.fill("secret_sauce");

  await loginPage.loginButton.click();

  await expect(loginPage.afterLoginTitle).toHaveText("Products");
});