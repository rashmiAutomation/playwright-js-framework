const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');

const { ShopPage } = require('../pages/ShopPage');


test('Validate Product Count', async ({ page }) => {

    const loginPage = new LoginPage(page);

    const shopPage = new ShopPage(page);

    await loginPage.navigate();

    await loginPage.login(
        'rahulshettyacademy',
        'Learning@830$3mK2'
    );

    await shopPage.validateProductCount(4);
});