import { Page } from '@playwright/test';

export function loginSelectors(page: Page) {
    return {
        usernameField: page.locator('[data-test="username"]'),
        passwordField: page.getByRole('textbox', { name: "password"}),
        loginButton: page.locator('[data-test="login-button"]'),
        errorMessage: page.locator('[data-test="error"]'),
        afterLoginTitle: page.locator('[data-test="title"]'),
    }
}