
import { LoginPage } from '../Pages/LoginPage';
import { test, expect, Locator } from '@playwright/test';

test.skip('login test', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    const username:Locator = page.locator('#user-name');
    const password:Locator = page.locator('#password');
    const loginButton:Locator = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})

test('login test with POM', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});