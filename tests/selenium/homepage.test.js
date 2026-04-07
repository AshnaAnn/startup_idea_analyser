const assert = require('node:assert/strict');
const { Builder, Browser, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
require('chromedriver');

async function run() {
  const options = new chrome.Options().addArguments(
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--window-size=1440,900'
  );

  const driver = await new Builder()
    .forBrowser(Browser.CHROME)
    .setChromeOptions(options)
    .build();

  try {
    await driver.get('http://127.0.0.1:8080');
    await driver.wait(until.titleIs('Startup Idea Analyser'), 10000);

    const title = await driver.getTitle();
    assert.ok(title && title.trim().length > 0, 'Expected homepage title to exist.');

    console.log(`Selenium check passed with title: ${title}`);
  } finally {
    await driver.quit();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
