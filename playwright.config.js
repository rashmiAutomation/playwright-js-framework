const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: true,
    workers:1,

    retries: 1,

    reporter: [
        ['html']
    ],

    use: {

        headless: false,

        screenshot: 'only-on-failure',

        trace: 'on-first-retry'
    }
});