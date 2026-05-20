const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) //constructor runs automatically when object is created.
    {

        this.page = page;

        this.username = '#username';
        this.password = '#password';
        this.signInBtn = '#signInBtn';
        this.errorMessage = '[style*="block"]';
    }

    async navigate() //Creating asynchronous method named navigate.
     {

        await this.page.goto(
            'https://rahulshettyacademy.com/loginpagePractise/'
        );
    }

    async login(username, password) //Method to perform login.
     {

        await this.page.fill(this.username, username);

        await this.page.fill(this.password, password);

        await this.page.click(this.signInBtn);
    }

    async validateError(message) //Method to validate error message.
    {
        await expect(
            this.page.locator(this.errorMessage)
        ).toContainText(message);
    }
}

module.exports = { LoginPage }; //Exports class so other files can use it.