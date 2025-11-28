const {test, expect} = require('@playwright/test');

test('SOftAsertions', async ({page}) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await expect.soft(page).toHaveTitle('STORE123');
    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect(page.locator('.navbar-brand')).toBeVisible();
})