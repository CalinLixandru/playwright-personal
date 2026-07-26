import {expect, test} from '@playwright/test';
import { login } from './support/loginHelper';
import { inventorySelectors } from './support/pageSelectors';

test.describe('Inventory Page - standard user', () => {
    
    test.beforeEach(async ({ page }) => {
        await login(page);
    });

    test('should display the correct title and items', async ({ page }) => {
        const inventory = inventorySelectors(page);
        await expect(page).toHaveTitle('Swag Labs');
        await expect(inventory.inventoryItem).toHaveCount(6);
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bolt T-Shirt' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Fleece Jacket' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Onesie' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Test.allTheThings() T-Shirt (Red)' })).toBeVisible(); 
    
        // Verify the prices of the items
        await expect(inventory.inventoryItem.filter({ hasText: "Sauce Labs Backpack" })).toContainText("$29.99");
        await expect(inventory.inventoryItem.filter({ hasText: "Sauce Labs Bike Light" })).toContainText("$9.99");
        await expect(inventory.inventoryItem.filter({ hasText: "Sauce Labs Bolt T-Shirt" })).toContainText("$15.99");
        await expect(inventory.inventoryItem.filter({ hasText: "Sauce Labs Fleece Jacket" })).toContainText("$49.99");
        await expect(inventory.inventoryItem.filter({ hasText: "Sauce Labs Onesie" })).toContainText("$7.99");
        await expect(inventory.inventoryItem.filter({ hasText: "Test.allTheThings() T-Shirt (Red)" })).toContainText("$15.99");
    });

    test('should allow adding and removing items from the cart', async ({ page }) => {
        const inventory = inventorySelectors(page);

        await inventory.addSauceBackpackButton.click();
        await expect(inventory.shoppingCartBadge).toHaveText('1');

        await inventory.addSauceBikeLightButton.click();
        await expect(inventory.shoppingCartBadge).toHaveText('2');

        await inventory.shoppingCartButton.click();

        await expect(inventory.itemName).toHaveCount(2);
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();

        await inventory.removeSauceBackpackButton.click();

        await expect(inventory.shoppingCartBadge).toHaveText('1');
        await expect(inventory.itemName).toHaveCount(1);
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' })).not.toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();

        await inventory.continueShoppingButton.click();
        await expect(inventory.inventoryItem).toHaveCount(6);

        await inventory.removeSauceBikeLightButton.click();
        await expect(inventory.shoppingCartBadge).toHaveCount(0);

        await inventory.shoppingCartButton.click();
        await expect(inventory.itemName).toHaveCount(0);
    });

    test('should navigate to the product details page when an item is clicked', async ({ page }) => {
        const inventory = inventorySelectors(page);

        await inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' }).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');
        await expect(inventory.itemName).toHaveText('Sauce Labs Backpack');
        await expect(inventory.itemDescription).toContainText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.');
        await expect(inventory.itemPrice).toHaveText('$29.99');

        await inventory.addToCartButton.click();
        await expect(inventory.shoppingCartBadge).toHaveText('1');

        await inventory.backToProductsButton.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(inventory.shoppingCartBadge).toHaveText('1');
        await expect(inventory.inventoryItem).toHaveCount(6);
    });

    test('should sort items by price and name', async ({ page }) => {
        const inventory = inventorySelectors(page);

        // default sorting is by name (A to Z)
        await expect(inventory.itemName.first()).toHaveText('Sauce Labs Backpack');
        await expect(inventory.itemName.last()).toHaveText('Test.allTheThings() T-Shirt (Red)');

        await inventory.sortDropdown.selectOption('lohi');
        await expect(inventory.itemPrice.first()).toHaveText('$7.99');
        await expect(inventory.itemPrice.last()).toHaveText('$49.99');

        await inventory.sortDropdown.selectOption('hilo');
        await expect(inventory.itemPrice.first()).toHaveText('$49.99');
        await expect(inventory.itemPrice.last()).toHaveText('$7.99');

        await inventory.sortDropdown.selectOption('za');
        await expect(inventory.itemName.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
        await expect(inventory.itemName.last()).toHaveText('Sauce Labs Backpack');
    });

    test('should be able to checkout and complete a purchase', async ({ page }) => {
        const inventory = inventorySelectors(page);

        await inventory.addSauceBackpackButton.click();
        await expect(inventory.shoppingCartBadge).toHaveText('1');

        await inventory.addSauceBikeLightButton.click();
        await expect(inventory.shoppingCartBadge).toHaveText('2');

        await inventory.shoppingCartButton.click();

        await expect(inventory.inventoryItem).toHaveCount(2);
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();

        await inventory.checkoutButton.click();

        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
        await inventory.continueButton.click();
        await expect(inventory.errorMessage).toHaveText('Error: First Name is required');

        await inventory.firstNameField.fill('John');
        await inventory.continueButton.click();
        await expect(inventory.errorMessage).toHaveText('Error: Last Name is required');

        await inventory.lastNameField.fill('Doe');
        await inventory.continueButton.click();
        await expect(inventory.errorMessage).toHaveText('Error: Postal Code is required');

        await inventory.zipCodeField.fill('12345');
        await inventory.continueButton.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

        await expect(inventory.inventoryItem).toHaveCount(2);
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
        await expect(inventory.itemName.filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();

        await expect(inventory.itemPrice.first()).toHaveText('$29.99');
        await expect(inventory.itemPrice.last()).toHaveText('$9.99');

        await expect(inventory.subtotalLabel).toHaveText('Item total: $39.98');
        await expect(inventory.taxLabel).toHaveText('Tax: $3.20');
        await expect(inventory.totalLabel).toHaveText('Total: $43.18');

        await inventory.finishButton.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await expect(inventory.ponyExpressImage).toBeVisible();
        await expect(inventory.completeHeader).toHaveText('Thank you for your order!');
        await expect(inventory.completeText).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
        
        const downloadPromise = page.waitForEvent('download');

        await inventory.generatePDFButton.click();

        const download = await downloadPromise;

        expect(download).toBeTruthy();
    });
});