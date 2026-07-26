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

export function inventorySelectors(page: Page) {
    return {
        inventoryItem: page.locator('[data-test="inventory-item"]'),
        itemName: page.locator('[data-test="inventory-item-name"]'),
        itemDescription: page.locator('[data-test="inventory-item-desc"]'),
        addSauceBackpackButton: page.locator('[data-test="add-to-cart-sauce-labs-backpack"]'),
        addSauceBikeLightButton: page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]'),
        shoppingCartBadge: page.locator('[data-test="shopping-cart-badge"]'),
        shoppingCartButton: page.locator('[data-test="shopping-cart-link"]'),
        removeSauceBackpackButton: page.locator('[data-test="remove-sauce-labs-backpack"]'),
        removeSauceBikeLightButton: page.locator('[data-test="remove-sauce-labs-bike-light"]'),
        continueShoppingButton: page.locator('[data-test="continue-shopping"]'),
        itemPrice: page.locator('[data-test="inventory-item-price"]'),
        checkoutButton: page.locator('[data-test="checkout"]'),
        addToCartButton: page.getByRole('button', { name: 'Add to Cart' }),
        backToProductsButton: page.getByRole('button', { name: 'Back to products' }),
        continueButton: page.getByRole('button', { name: 'Continue' }),
        firstNameField: page.locator('[data-test="firstName"]'),
        lastNameField: page.locator('[data-test="lastName"]'),
        zipCodeField: page.locator('[data-test="postalCode"]'),
        subtotalLabel: page.locator('[data-test="subtotal-label"]'),
        taxLabel: page.locator('[data-test="tax-label"]'),
        totalLabel: page.locator('[data-test="total-label"]'),
        finishButton: page.getByRole('button', { name: 'Finish' }),
        ponyExpressImage: page.locator('[data-test="pony-express"]'),
        completeHeader: page.locator('[data-test="complete-header"]'),
        completeText: page.locator('[data-test="complete-text"]'),
        generatePDFButton: page.getByRole('button', { name: 'Generate PDF order'}),
        errorMessage: page.locator('[data-test="error"]'),
        sortDropdown: page.locator('[data-test="product-sort-container"]'),
    }
}