const { expect } = require('chai');
const { Builder, By, until } = require('selenium-webdriver');

describe('Zomato Web App Tests', function() {
    let driver;

    before(async function() {
        driver = await new Builder().forBrowser('chrome').build();
    });

    after(async function() {
        await driver.quit();
    });

    it('should load the homepage', async function() {
        await driver.get('https://www.zomato.com');
        const title = await driver.getTitle();
        expect(title).to.include('Zomato');
    });

    // Additional tests can be added here
});