const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');

const { users } = require('../utils/testData');


test('Valid Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    await expect(page).toHaveURL(/shop/);
});


test('Invalid Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );

    await loginPage.validateError('Incorrect');
});