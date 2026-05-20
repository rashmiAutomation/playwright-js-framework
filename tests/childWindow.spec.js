const { test } = require('@playwright/test');

test('Child Window Handling', async ({ page, context }) => {

    await page.goto(
        'https://rahulshettyacademy.com/loginpagePractise/'
    );

    // Wait for new tab while clicking link
    const [childPage] = await Promise.all([

        context.waitForEvent('page'),

        page.locator('.blinkingText').first().click()
    ]);

    // Wait for child page to load
    await childPage.waitForLoadState();

    // Capture text
    const text = await childPage
        .locator('.red')
        .textContent();

    console.log(text);

    await childPage.close();
});