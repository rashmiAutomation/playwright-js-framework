const { expect } = require('@playwright/test');

class ShopPage {

    constructor(page) {

        this.page = page;

        this.products = '.card-body';
    }

    async validateProductCount(count) {

        await expect(
            this.page.locator(this.products)
        ).toHaveCount(count);
    }
}

module.exports = { ShopPage };