function waitForElement(driver, xpath) {
    return driver.wait(until.elementLocated(By.xpath(xpath)), 10000);
}

module.exports = { waitForElement };
